#!/usr/bin/env python3
"""Exhaustively decompose a combined OpenJVS Javadoc HTML file into a Copilot skill."""
from pathlib import Path
from bs4 import BeautifulSoup
import argparse, re, json, shutil, zipfile, html

NAV_PREFIXES=('allclasses-','package-','index-','constant-values','deprecated-list','help-doc','overview-','stylesheet','script')
def slug(s):
    s=re.sub(r'([a-z0-9])([A-Z])',r'\1-\2',s).lower()
    return re.sub(r'[^a-z0-9]+','-',s).strip('-') or 'symbol'
def clean(t): return re.sub(r'\s+',' ',html.unescape(t or '')).strip()
def domain(name,pkg,desc):
    x=(name+' '+pkg+' '+desc).lower()
    rules=[
      ('access-control-security',['accesscontrol','security','privilege','capability']),
      ('accounting-settlement-treasury',['acct','acs','account','payment','settlement','cash','repo']),
      ('physical-commodities-logistics',['nomination','cargo','parcel','pipeline','power','gas','delivery','tank','comm']),
      ('market-data-pricing-risk',['risk','credit','market','price','rate','reset','reval','position','curve']),
      ('tables-database-reference',['table','query','dbase','database','ref','search']),
      ('integration-files-messaging',['bridge','file','afs','afe','email','ftp','gateway','broadcast','connex']),
      ('reporting-analytics-ui',['report','chart','crystal','ask','dashboard','docgen']),
      ('processing-workflow-reconciliation',['workflow','automatch','recon','processing','closeout','endofday']),
      ('import-export-data-management',['import','export','migration','warehouse','datamap']),
      ('plugins-callbacks-toolkit',['plugin','callback','listener','toolkit']),
    ]
    for d,ks in rules:
      if any(k in x for k in ks): return d
    return 'core-runtime-utilities'

def split_pages(soup):
    pages=[]
    # Combined file uses section wrappers and file-title headings.
    for sec in soup.find_all('section'):
        h=sec.find(class_='file-title') or sec.find(['h1','h2'])
        if h: pages.append((clean(h.get_text()),sec))
    if pages:return pages
    # Fallback: headings ending in .html delimit embedded pages.
    hs=[h for h in soup.find_all(['h2','h3']) if clean(h.get_text()).lower().endswith('.html')]
    for h in hs:
        nodes=[]
        for n in h.next_siblings:
            if getattr(n,'name',None) in ('h2','h3') and clean(n.get_text()).lower().endswith('.html'):break
            nodes.append(str(n))
        pages.append((clean(h.get_text()),BeautifulSoup(''.join(nodes),'html.parser')))
    return pages

def parse_page(filename,node):
    base=re.sub(r'_\d+(?=\.html$)','',filename,flags=re.I)
    if not base.lower().endswith('.html') or base.lower().startswith(NAV_PREFIXES):return None
    title=node.find(class_='title') or node.find('h2') or node.find('h1')
    if not title:return None
    title_text=clean(title.get_text())
    m=re.search(r'\b(Class|Interface|Enum|Exception|Annotation Type)\s+([\w$]+)',title_text,re.I)
    if not m:return None
    kind=m.group(1).lower(); name=m.group(2)
    pkg_el=node.find(class_='subTitle'); pkg=clean(pkg_el.get_text()) if pkg_el else ''
    desc_el=node.select_one('.description .block'); desc=clean(desc_el.get_text(' ')) if desc_el else ''
    decl=node.select_one('.description pre'); declaration=clean(decl.get_text(' ')) if decl else ''
    methods=[]; constructors=[]; constants=[]; examples=[]
    # JavaDoc method/constructor details are h4 + pre in blockList.
    for h4 in node.find_all('h4'):
        pre=h4.find_next('pre')
        if not pre:continue
        sig=clean(pre.get_text(' '))
        if not ('(' in sig and ')' in sig):continue
        item=h4.find_parent('li') or h4.parent
        block=item.select_one('.block') if item else None
        detail=clean(block.get_text(' ')) if block else ''
        params=[]; returns=''; throws=[]; tags={}
        if item:
            for dt in item.find_all('dt'):
                label=clean(dt.get_text()).rstrip(':')
                vals=[]
                for sib in dt.find_next_siblings():
                    if sib.name=='dt':break
                    if sib.name=='dd': vals.append(clean(sib.get_text(' ')))
                if label=='Parameters':params=vals
                elif label=='Returns':returns=' '.join(vals)
                elif label=='Throws':throws=vals
                else:tags[label]=' '.join(vals)
            for ex in item.find_all('pre'):
                et=clean(ex.get_text('\n'))
                if ex is not pre and et:examples.append(et)
        rec={'name':clean(h4.get_text()),'signature':sig,'description':detail,'parameters':params,'returns':returns,'throws':throws,'tags':tags}
        (constructors if rec['name']==name else methods).append(rec)
    if kind=='enum':
        for a in node.select('.enumConstantSummary .memberNameLink, #enum.constant.summary ~ * .memberNameLink'):
            v=clean(a.get_text())
            if v and v not in constants:constants.append(v)
    return {'name':name,'kind':kind,'package':pkg,'declaration':declaration,'description':desc,'sourcePages':[filename],
            'constructors':constructors,'methods':methods,'constants':constants,'examples':list(dict.fromkeys(examples))}

def key(r):
    sig=r['signature']; return re.sub(r'\s+',' ',sig)
def merge(items):
    out={}
    for x in items:
        q=out.setdefault((x['package'],x['name']),x)
        if q is not x:
            q['sourcePages']+=x['sourcePages']
            for fld in ('constructors','methods'):
                seen={key(v) for v in q[fld]}
                q[fld]+=[v for v in x[fld] if key(v) not in seen]
            q['constants']=list(dict.fromkeys(q['constants']+x['constants']))
            q['examples']=list(dict.fromkeys(q['examples']+x['examples']))
            if not q['description']:q['description']=x['description']
    return list(out.values())
def md_symbol(x):
    lines=[f"# {x['name']}",'',f"**Package:** `{x['package']}`  ",f"**Kind:** {x['kind']}  ",f"**Declaration:** `{x['declaration']}`",'',x['description'] or 'No class-level description documented.','']
    if x['constants']:
        lines+=['## Constants','']+[f"- `{c}`" for c in x['constants']]+['']
    for label,fld in [('Constructors','constructors'),('Methods','methods')]:
        lines += [f'## {label}','']
        if not x[fld]:lines+=['None documented.',''];continue
        for r in x[fld]:
            lines += [f"### `{r['name']}`",'', '```java',r['signature'],'```','',r['description'] or 'No description documented.','']
            if r['parameters']:lines+=['**Parameters**']+[f'- {p}' for p in r['parameters']]+['']
            if r['returns']:lines += [f"**Returns:** {r['returns']}",'']
            if r['throws']:lines+=['**Throws**']+[f'- {v}' for v in r['throws']]+['']
            for k,v in r['tags'].items():
                if v:lines += [f'**{k}:** {v}','']
    if x['examples']:
        lines+=['## Source examples','']
        for e in x['examples']: lines+=['```java',html.unescape(e),'```','']
    else: lines+=['## Source examples','','No source example documented.','']
    lines += ['## Provenance','',f"Embedded pages: {', '.join(f'`{p}`' for p in x['sourcePages'])}",'']
    return '\n'.join(lines)
def main():
    ap=argparse.ArgumentParser();ap.add_argument('html');ap.add_argument('--out',default='endur-openjvs-api-complete');a=ap.parse_args()
    src=Path(a.html);out=Path(a.out)
    if out.exists():shutil.rmtree(out)
    raw=src.read_text(encoding='utf-8',errors='ignore');soup=BeautifulSoup(raw,'html.parser')
    pages=split_pages(soup); parsed=[x for f,n in pages if (x:=parse_page(f,n))]
    symbols=merge(parsed)
    for d in ['references/apis','references/enums','references/domains','references/concepts','scripts']: (out/d).mkdir(parents=True,exist_ok=True)
    sm={};domains={};coverage=[]
    for x in symbols:
        d=domain(x['name'],x['package'],x['description']);domains.setdefault(d,[]).append(x)
        folder='enums' if x['kind']=='enum' else 'apis';rel=f'references/{folder}/{slug(x["name"])}.md'
        (out/rel).write_text(md_symbol(x),encoding='utf-8')
        sm[x['name']]={'reference':rel,'domain':d,'kind':x['kind']}
        for r in x['constructors']+x['methods']:
            sm[f"{x['name']}.{r['name']}"]={'reference':rel,'domain':d,'kind':'callable'}
        coverage.append({'symbol':x['name'],'package':x['package'],'sourcePages':x['sourcePages'],'constructors':len(x['constructors']),'methods':len(x['methods']),'constants':len(x['constants']),'examples':len(x['examples']),'status':'complete'})
    for d,vals in sorted(domains.items()):
        lines=[f'# {d.replace("-"," ").title()}','']+[f"- [{x['name']}](../{'enums' if x['kind']=='enum' else 'apis'}/{slug(x['name'])}.md) - {len(x['constructors'])} constructor(s), {len(x['methods'])} method(s), {len(x['constants'])} constant(s)" for x in sorted(vals,key=lambda z:z['name'].lower())]
        (out/f'references/domains/{d}.md').write_text('\n'.join(lines)+'\n')
    (out/'references/symbol-map.json').write_text(json.dumps(sm,indent=2,sort_keys=True))
    (out/'references/coverage.json').write_text(json.dumps(coverage,indent=2))
    (out/'references/index.md').write_text('# Reference index\n\n'+'\n'.join(f'- [{d.replace("-"," ").title()}](domains/{d}.md)' for d in sorted(domains))+'\n')
    (out/'SKILL.md').write_text('''---\nname: endur-openjvs-api\ndescription: Exact OpenJVS API, enum, exception, callback, signature, metadata, and source-example lookup.\n---\n# Endur OpenJVS API\n1. Resolve the symbol in `references/symbol-map.json`.\n2. Open only the routed reference.\n3. Copy exact signatures. Never merge overloads or invent members.\n4. Preserve return types, ordered parameters, exceptions, versions, privileges, ownership, and deprecation.\n5. Use source examples only when present; otherwise state that none is documented.\n''')
    report={'embeddedPages':len(pages),'parsedPages':len(parsed),'uniqueSymbols':len(symbols),'constructors':sum(len(x['constructors']) for x in symbols),'methods':sum(len(x['methods']) for x in symbols),'enumConstants':sum(len(x['constants']) for x in symbols),'sourceExamples':sum(len(x['examples']) for x in symbols)}
    (out/'extraction-report.json').write_text(json.dumps(report,indent=2))
    # Strict source/output validation
    errors=[]
    for c in coverage:
        r=out/sm[c['symbol']]['reference']
        if not r.exists():errors.append('missing '+c['symbol'])
        txt=r.read_text()
        if txt.count('```java') < c['constructors']+c['methods']+c['examples']:errors.append('declaration/example loss '+c['symbol'])
    report['validationErrors']=errors;(out/'extraction-report.json').write_text(json.dumps(report,indent=2))
    if errors:raise SystemExit('\n'.join(errors[:20]))
    zp=out.with_suffix('.zip')
    with zipfile.ZipFile(zp,'w',zipfile.ZIP_DEFLATED) as z:
        for f in out.rglob('*'):
            if f.is_file():z.write(f,f.relative_to(out.parent))
    print(json.dumps(report,indent=2));print(zp)
if __name__=='__main__':main()
