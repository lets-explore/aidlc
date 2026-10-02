#!/usr/bin/env python3
"""Exhaustively decompose a combined OpenJVS Javadoc HTML file into a Copilot skill."""
from pathlib import Path
from bs4 import BeautifulSoup
from collections import Counter
import importlib.util
import argparse, re, json, zipfile, html

NAV_PREFIXES=('allclasses-','package-','index-','constant-values','deprecated-list','help-doc','overview-')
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

def extract_enum_constants(node):
    constants=[]
    tables=[]
    for table in node.find_all('table'):
        caption=table.find('caption')
        label=' '.join((str(table.get('summary','')),clean(caption.get_text(' ')) if caption else '')).lower()
        if 'enum constant' in label:
            tables.append(table)
    anchor=node.find('a',attrs={'name':'enum.constant.summary'}) or node.find(id='enum.constant.summary')
    if anchor:
        table=anchor.find_next('table')
        if table and table not in tables:
            tables.append(table)
    for container in node.select('.enumConstantSummary, #enum-constant-summary'):
        links=container.select('.memberNameLink a') or container.find_all('a')
        for link in links:
            name=clean(link.get_text(' ',strip=True))
            if re.fullmatch(r'[A-Za-z_$][\w$]*',name) and name not in constants:
                constants.append(name)
    for table in tables:
        links=table.select('.memberNameLink a') or table.find_all('a')
        for link in links:
            name=clean(link.get_text(' ',strip=True))
            if re.fullmatch(r'[A-Za-z_$][\w$]*',name) and name not in constants:
                constants.append(name)
    return constants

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
        constants=extract_enum_constants(node)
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

def skill_markdown():
    return '''---
name: endur-openjvs-api
description: "Use for any work involving Endur/OpenJVS Java (JVS), including authoring, reviewing, debugging, or explaining the code, even when the request does not explicitly ask for API signatures. Consult this skill for vendor classes, methods, signatures, enums, exceptions, callbacks, metadata, and examples. Not for general Java or database-schema work unrelated to JVS."
---
# Endur OpenJVS API

Use this skill as exact OpenJVS vendor documentation, not as a general Java guide.

## Progressive lookup

1. For a known type or member, search `references/symbol-map.json` for `Type` or `Type.member` and follow its `reference` path.
2. If the symbol is unknown or ambiguous, use `references/index.md` to choose one domain, then search that domain file for candidate names and resolve the chosen symbol in the map.
3. If the same type name exists in multiple packages, use the package-qualified map key `package.Type` or `package.Type.member`.
4. Open only the routed file under `references/apis/` or `references/enums/`. Do not load the full symbol map, all domains, or all API pages into context.

## Use the reference

- Match the exact overload using its full signature, ordered parameters, and return type; do not merge overloads or invent members.
- For enums, use the enum reference for documented constants and methods.
- Preserve documented exceptions, version/privilege/ownership/deprecation tags, and source examples. Distinguish undocumented details from verified API facts.
- If a symbol is not indexed, report that limitation instead of guessing; search a nearby documented type only when it directly clarifies the request.
'''

def main():
    ap=argparse.ArgumentParser();ap.add_argument('html');ap.add_argument('--out',default='endur-openjvs-api-complete');a=ap.parse_args()
    src=Path(a.html);out=Path(a.out)
    zp=out.with_suffix('.zip')
    if out.exists() or zp.exists():raise SystemExit(f'Output path already exists; choose a new --out path: {out}')
    raw=src.read_text(encoding='utf-8',errors='ignore')
    parser='lxml' if importlib.util.find_spec('lxml') else 'html.parser'
    soup=BeautifulSoup(raw,parser)
    pages=split_pages(soup); parsed=[x for f,n in pages if (x:=parse_page(f,n))]
    symbols=merge(parsed)
    for d in ['references/apis','references/enums','references/domains','references/concepts','scripts']: (out/d).mkdir(parents=True,exist_ok=True)
    sm={};domains={};coverage=[]
    name_counts=Counter(x['name'] for x in symbols)
    base_path_counts=Counter(('enums' if x['kind']=='enum' else 'apis',slug(x['name'])) for x in symbols)
    reference_by_symbol={};path_owners={}
    for x in symbols:
        folder='enums' if x['kind']=='enum' else 'apis'
        stem=slug(x['name'])
        if base_path_counts[(folder,stem)]>1: stem=f'{slug(x["package"])}-{stem}'
        rel=f'references/{folder}/{stem}.md'
        owner=path_owners.get(rel)
        current=(x['package'],x['name'])
        if owner and owner!=current: raise ValueError(f'reference path collision: {rel} for {owner} and {current}')
        path_owners[rel]=current
        reference_by_symbol[current]=rel
    def add_route(key,route):
        existing=sm.get(key)
        if existing and existing!=route: raise ValueError(f'ambiguous symbol-map key: {key}')
        sm[key]=route
    for x in symbols:
        d=domain(x['name'],x['package'],x['description']);domains.setdefault(d,[]).append(x)
        rel=reference_by_symbol[(x['package'],x['name'])]
        (out/rel).write_text(md_symbol(x),encoding='utf-8')
        route={'reference':rel,'domain':d,'kind':x['kind'],'package':x['package']}
        qualified_name=f'{x["package"]}.{x["name"]}' if x['package'] else x['name']
        add_route(qualified_name,route)
        if name_counts[x['name']]==1: add_route(x['name'],route)
        for r in x['constructors']+x['methods']:
            callable_route={**route,'kind':'callable'}
            add_route(f'{qualified_name}.{r["name"]}',callable_route)
            if name_counts[x['name']]==1: add_route(f"{x['name']}.{r['name']}",callable_route)
        coverage.append({'symbol':x['name'],'package':x['package'],'reference':rel,'sourcePages':x['sourcePages'],'constructors':len(x['constructors']),'methods':len(x['methods']),'constants':len(x['constants']),'examples':len(x['examples']),'status':'complete'})
    for d,vals in sorted(domains.items()):
        lines=[f'# {d.replace("-"," ").title()}','']+[f"- [{x['name']}](../{reference_by_symbol[(x['package'],x['name'])].split('/',1)[1]}) - {len(x['constructors'])} constructor(s), {len(x['methods'])} method(s), {len(x['constants'])} constant(s)" for x in sorted(vals,key=lambda z:(z['name'].lower(),z['package'].lower()))]
        (out/f'references/domains/{d}.md').write_text('\n'.join(lines)+'\n')
    (out/'references/symbol-map.json').write_text(json.dumps(sm,indent=2,sort_keys=True))
    (out/'references/coverage.json').write_text(json.dumps(coverage,indent=2))
    (out/'references/index.md').write_text('# Reference index\n\n'+'\n'.join(f'- [{d.replace("-"," ").title()}](domains/{d}.md)' for d in sorted(domains))+'\n')
    (out/'SKILL.md').write_text(skill_markdown(),encoding='utf-8')
    report={'parser':parser,'embeddedPages':len(pages),'parsedPages':len(parsed),'uniqueSymbols':len(symbols),'constructors':sum(len(x['constructors']) for x in symbols),'methods':sum(len(x['methods']) for x in symbols),'enumConstants':sum(len(x['constants']) for x in symbols),'sourceExamples':sum(len(x['examples']) for x in symbols)}
    (out/'extraction-report.json').write_text(json.dumps(report,indent=2))
    # Strict source/output validation
    errors=[]
    for c in coverage:
        r=out/c['reference']
        if not r.exists():errors.append('missing '+c['symbol'])
        txt=r.read_text()
        if txt.count('```java') < c['constructors']+c['methods']+c['examples']:errors.append('declaration/example loss '+c['symbol'])
    for x in symbols:
        rel=reference_by_symbol[(x['package'],x['name'])]
        txt=(out/rel).read_text()
        for member in x['constructors']+x['methods']:
            if member['signature'] not in txt:errors.append(f"signature loss {x['package']}.{x['name']}.{member['name']}: {member['signature']}")
        for constant in x['constants']:
            if f'- `{constant}`' not in txt:errors.append(f'constant loss {x["package"]}.{x["name"]}.{constant}')
    for key,route in sm.items():
        if not (out/route['reference']).is_file():errors.append('missing symbol-map route '+key)
    report['validationErrors']=errors;(out/'extraction-report.json').write_text(json.dumps(report,indent=2))
    if errors:raise SystemExit('\n'.join(errors[:20]))
    with zipfile.ZipFile(zp,'w',zipfile.ZIP_DEFLATED) as z:
        for f in out.rglob('*'):
            if f.is_file():z.write(f,f.relative_to(out.parent))
    print(json.dumps(report,indent=2));print(zp)
if __name__=='__main__':main()
