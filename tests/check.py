"""星海鉄道の自動チェック。始発から終点まで走らせて、エラーがないか確かめる。

使い方: pip install playwright のあと  python3 tests/check.py
"""
import os
import sys
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SHOTS = ROOT / "check-shots"
STARS = ["惑星おりがみ", "惑星みちくさ", "惑星もふもふ", "惑星まよなか", "惑星あしあと"]
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]

SETUP = """() => {
  const h = __h;
  document.getElementById('intro').remove();
  window.go = f => { for (let n = 0; n < 12000; n++) { if (f()) return true;
    h.sim(.05); h.camera(.05); h.veilStep(.05); } return false; };
  h.depart();
}"""
# 惑星に入り、駅に着いて、次へのボタンが出るまで進める
RIDE = """() => {
  const h = __h;
  if (!go(() => h.S.star === 2 && h.S.arr === 0)) return 'timeout: 惑星に入れない';
  if (!go(() => h.S.arr === 3)) return 'timeout: 駅に着かない';
  h.tick(.01); h.hud(); h.draw();
  const gl = h.R.getContext();
  return { where: document.getElementById('where').textContent, lost: gl.isContextLost(), gl: gl.getError() };
}"""
NEXT = """() => { const r = document.getElementById('ride'); if (r.hidden) return false; r.click(); return go(() => __h.S.star !== 2); }"""


def main():
    SHOTS.mkdir(exist_ok=True)
    errors, failed = [], []

    def check(ok, name, more=""):
        print(("OK   " if ok else "NG   ") + name + (f"  {more}" if more else ""), flush=True)
        if not ok:
            failed.append(name)

    with sync_playwright() as p:
        browser = p.chromium.launch(channel=os.environ.get("CHECK_CHANNEL") or None, args=ARGS)
        page = browser.new_page(viewport={"width": 640, "height": 360})
        page.on("pageerror", lambda e: errors.append(str(e)[:300]))
        page.on("console", lambda m: errors.append(m.text[:300]) if m.type == "error" else None)
        outside = []
        page.on("request", lambda r: outside.append(r.url[:120]) if r.url.startswith("http") else None)

        t = time.time()
        page.goto((ROOT / "index.html").as_uri() + "?test")
        page.wait_for_function("!document.getElementById('ticket').disabled", timeout=180000)
        check(True, "起動", f"{time.time() - t:.0f}秒")
        page.evaluate("() => __h.draw()")
        page.screenshot(path=SHOTS / "0_start.png")

        page.evaluate(SETUP)
        for i, name in enumerate(STARS):
            r = page.evaluate(RIDE)
            ok = isinstance(r, dict) and name[2:] in r["where"] and not r["lost"] and r["gl"] == 0
            check(ok, name, str(r))
            if not isinstance(r, dict):
                break
            page.evaluate("() => __h.draw()")
            page.screenshot(path=SHOTS / f"{i + 1}_star.png")
            if i < len(STARS) - 1 and not page.evaluate(NEXT):
                check(False, name + "から発車")
                break
        check(not errors, "エラーなし", " / ".join(errors[:5]))
        check(not outside, "外部との通信なし", " / ".join(outside[:5]))
        browser.close()

    print("\n結果:", "すべてOK" if not failed else "NG → " + "、".join(failed))
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
