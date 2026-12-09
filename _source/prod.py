# Build the live-site copy in dist/: no draft bits, clean URLs, Brass baked in.
import os, re, shutil, json
R=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(R,'site'); D=os.path.join(R,'dist')
shutil.rmtree(D,ignore_errors=True); os.makedirs(D)
PAGES=['index.html','capacity.html','consulting.html','wild-order.html','about.html','contact.html','wild-order-terms.html','capacity-terms.html','404.html','email-signup.html','gyst-day.html']
for d in ['img','og']: shutil.copytree(os.path.join(S,d),os.path.join(D,d))
for f in ['site.css','favicon.ico','favicon-32.png','apple-touch-icon.png','icon-192.png','robots.txt','sitemap.xml','llms.txt']:
    shutil.copy(os.path.join(S,f),D)
names=[p[:-5] for p in PAGES]
def clean(h):
    h=re.sub(r'<div class="palpick mono".*?<span class="pn"></span></div>','',h,flags=re.S)
    h=re.sub(r'<div class="sample"><div class="wrap">Draft rebuild.*?</div></div>','',h,flags=re.S)
    def link(m):
        n,frag=m.group(1),m.group(2) or ''
        return 'href="'+('/' if n=='index' else '/'+n)+frag+'"'
    h=re.sub(r'href="('+'|'.join(map(re.escape,names))+r')\.html(#[^"]*)?"',link,h)
    h=re.sub(r'(src|href)="(img|og)/',r'\1="/\2/',h)
    h=h.replace('href="site.css"','href="/site.css"').replace('src="site.js"','src="/site.js"')
    h=h.replace('data-pal="tile"','data-pal="brass"')
    return h
for p in PAGES:
    h=open(os.path.join(S,p)).read()
    if p=='index.html':
        h=h.replace('<meta name="claude:viewport-fit-sides" content="cover">\n','')
        h='<!doctype html>\n<html lang="en" data-pal="brass"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'+h.replace('<header class="bar">','</head><body>\n<header class="bar">',1)+'\n</body></html>'
    h=clean(h)
    assert 'palpick' not in h and 'Draft rebuild' not in h, p
    open(os.path.join(D,p),'w').write(h)
js=open(os.path.join(S,'site.js')).read()
js=re.sub(r'/\* palette switcher \(draft review only\) \*/\n\(\(\)=>\{.*?set\(cur\)\}\)\(\);\n','',js,flags=re.S)
assert 'za-pal' not in js
open(os.path.join(D,'site.js'),'w').write(js)
json.dump({"cleanUrls":True,"trailingSlash":False,"redirects":[{"source":"/offerings","destination":"/","permanent":True},{"source":"/home","destination":"/","permanent":True}]},open(os.path.join(D,'vercel.json'),'w'),indent=2)
print('dist ok', len(os.listdir(D)))
