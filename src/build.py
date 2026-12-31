# 使い方：このフォルダで npm install を1回、そのあと python3 build.py
import json,base64,subprocess
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
D={'img':{k:'data:image/jpeg;base64,'+b(f'assets/{k}.jpg') for k in('earth','lights','moon','milky')},'stars':b('assets/stars.bin')}
subprocess.run(['npx','esbuild','main.js','--bundle','--minify','--format=iife','--legal-comments=inline','--outfile=app.js','--log-level=warning'],check=True)
h=open('index.src.html').read().replace('/*DATA*/','window.DATA='+json.dumps(D)).replace('/*APP*/',open('app.js').read().replace('</script','<\\/script'))
open('../index.html','w').write(h);print(round(len(h)/1e6,2),'MB')
