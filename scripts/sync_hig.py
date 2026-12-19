#!/usr/bin/env python3
"""Download the current Human Interface Guidelines as markdown into .hig-cache/md/ for local reference.

Apple's text stays on your machine (.hig-cache is gitignored). Run it when the HIG changes or before an audit
that needs Apple's exact wording: python3 scripts/sync_hig.py
"""
import json,urllib.request,os,time,sys
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','.hig-cache')
os.makedirs(ROOT,exist_ok=True); os.chdir(ROOT)
BASE='https://developer.apple.com/tutorials/data'
seen=set(); queue=['/design/human-interface-guidelines']
os.makedirs('md',exist_ok=True)
def inline(items,refs):
    out=''
    for i in items or []:
        t=i.get('type')
        if t=='text': out+=i['text']
        elif t in('emphasis','strong'): out+=inline(i.get('inlineContent'),refs)
        elif t=='codeVoice': out+='`'+i['code']+'`'
        elif t=='reference':
            r=refs.get(i['identifier'],{}); out+=r.get('title','')
        elif 'inlineContent' in i: out+=inline(i['inlineContent'],refs)
    return out
def blocks(items,refs,depth=0):
    out=[]
    for b in items or []:
        t=b.get('type')
        if t=='heading': out.append('#'*(b.get('level',2)+1)+' '+b['text'])
        elif t=='paragraph': out.append(inline(b.get('inlineContent'),refs))
        elif t in('unorderedList','orderedList'):
            for it in b.get('items',[]): out.append('  '*depth+'- '+' '.join(blocks(it.get('content'),refs,depth+1)))
        elif t=='aside': out.append('> **'+(b.get('name') or b.get('style',''))+'**: '+' '.join(blocks(b.get('content'),refs)))
        elif t=='table':
            for row in b.get('rows',[]): out.append('| '+' | '.join(' '.join(blocks(c,refs)) for c in row)+' |')
        elif t=='row':
            for col in b.get('columns',[]): out+=blocks(col.get('content'),refs,depth)
        elif t=='tabNavigator':
            for tab in b.get('tabs',[]): out.append('**'+tab.get('title','')+'**'); out+=blocks(tab.get('content'),refs,depth)
        elif 'content' in b: out+=blocks(b['content'],refs,depth)
    return out
while queue:
    p=queue.pop(0)
    if p in seen: continue
    seen.add(p)
    try:
        req=urllib.request.Request(BASE+p+'.json',headers={'User-Agent':'Mozilla/5.0'})
        d=json.load(urllib.request.urlopen(req,timeout=30))
    except Exception as e: print('ERR',p,e,file=sys.stderr); continue
    refs=d.get('references',{})
    for v in refs.values():
        u=v.get('url','')
        if u.startswith('/design/human-interface-guidelines/') and '#' not in u and u not in seen: queue.append(u)
    title=d.get('metadata',{}).get('title','')
    abstract=inline(d.get('abstract'),refs)
    body=[]
    for s in d.get('primaryContentSections',[]): body+=blocks(s.get('content'),refs)
    slug=p.rsplit('/',1)[-1]
    open(f'md/{slug}.md','w').write(f'# {title}\nSource: https://developer.apple.com{p}\n\n{abstract}\n\n'+'\n\n'.join(x for x in body if x.strip()))
    time.sleep(0.3)
print(len(seen))
