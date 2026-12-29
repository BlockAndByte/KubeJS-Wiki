"""Read-only checks for a native GitHub Pages build. Python standard library only."""
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
from collections import defaultdict
from difflib import SequenceMatcher
import html, hashlib, json, re, sys
import xml.etree.ElementTree as ET

import syntax_format
syntax_counts={}
source = Path(__file__).resolve().parents[1]
site = Path(sys.argv[1] if len(sys.argv)>1 else '_site').resolve()
origin = 'https://blockandbyte.github.io'
base = '/KubeJS-Wiki/'
def read(p):
    return p.read_text(encoding='utf-8-sig')
def load(name):
    return json.loads(read(source/'_data'/(name+'.json')))
def canonical(path):
    return origin+base+re.sub(r'(^|/)index\.html$',r'\1',path)
def need(ok, msg):
    if not ok:
        raise ValueError(msg)
def local(path):
    need(path.startswith(base), 'Outside wiki: '+path)
    return unquote(path[len(base):])+('index.html' if path.endswith('/') else '')
def check_list(label, urls, expected):
    need(len(urls)==len(set(urls)), label+' has duplicate URLs')
    need(set(urls)==expected, label+' differs: '+str(sorted(set(urls)^expected)[:5]))

topics,records = load('topic_map'),load('records')
advanced=set(load('advanced'))
hubs={url.lstrip('/') for url in topics.get('tasks.advanced-hackery',{}).values()}
need(hubs=={'/'.join(p.split('/')[:2])+'/tasks/advanced-hackery.html' for p in advanced},
     'Missing or empty Advanced Hackery directory')
pages={'index.html':None}
by_env=defaultdict(set)
for topic,versions in topics.items():
    for env,route in versions.items():
        p=route.lstrip('/')
        need(p not in pages, 'Duplicate page '+p)
        need(not {'planned','roadmap'} & set(p.split('/')), 'Roadmap page '+p)
        pages[p]=(env,topic)
        by_env[env].add(topic)
need(set(records)==set(by_env),'Environment mismatch')
for env,ids in by_env.items():
    need(set(records[env])==ids, 'Metadata mismatch '+env)
    root=topics['wiki.home'][env].lstrip('/').removesuffix('index.html')
    index=json.loads(read(site/root/'search-index.json'))
    catalog=json.loads(read(site/root/'catalog.json'))['pages']
    check_list('Search index', [root+e['path'] for e in index],
               {topics[t][env].lstrip('/') for t in ids})
    need(set(catalog)=={e['path'] for e in index},'Filter catalog does not match search index')
    for e in index:
        p=root+e['path']
        _,key=pages[p]
        record=records[env][key]
        need(bool(e.get('advanced'))==(p in advanced),'Incorrect search visibility '+p)
        need((record['menu']=='advanced')==(p in advanced|hubs),'Incorrect Advanced Hackery menu '+p)
        text=read(source/record['source'])
        try:
            syntax_counts[p]=syntax_format.audit(text)
        except AssertionError as error:
            raise AssertionError(f'{p} — {error}') from error
        need(hashlib.sha256(text.encode()).hexdigest()==record['source_hash'], 'Regenerate metadata for '+p)
        head,body=text.split('\n---\n',1)
        need('topic_id: '+key in head and e['text']==body, 'Stale article or index '+p)
        need(record['guide']==catalog[e['path']] and record['guide']['status'] in ('Example','Reference'),'Unapproved status '+p)
        need(not re.search(r'^(planned|draft):\s*true|^published:\s*false',head,re.M),'Unpublished '+p)
        need(record['source']==p[:-5]+'.md','Stale source path '+p)
    missing=set(topics)-ids
    if missing:
        print('Topic gaps',env,len(missing),sorted(missing)[:10])

print(sum(map(len,syntax_counts.values())),'syntax sections,',sum(map(sum,syntax_counts.values())),'argument tables')
expected={canonical(p) for p in pages}
check_list('all-pages.txt',read(site/'all-pages.txt').splitlines(),expected)
check_list('sitemap.xml',[e.text for e in ET.parse(site/'sitemap.xml').iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc')],expected)
actual={p.relative_to(site).as_posix() for p in site.rglob('*.html')}
need(actual==set(pages),'Unexpected or missing HTML '+str(sorted(actual^set(pages))[:8]))
def check_script(script,p):
    need(not re.search(r'\blocation\s*(?:\.\s*(?:replace|assign)\s*\(|(?:\.\s*href\s*)?=(?!=))',script),'Script redirect '+p)

for asset in site.rglob('*.js'):
    check_script(read(asset),str(asset))
current_versions=set(load('latest').values())
graph=defaultdict(set)
titles=defaultdict(dict)
anchors={}
refs=[]
for p in sorted(actual):
    body=read(site/p)
    # Only direct destinations are allowed, including on canonical pages.
    need(not re.search(r"""<meta\b[^>]*\bhttp-equiv\s*=\s*["']?refresh\b""",body,re.I),'Meta refresh '+p)
    for script in re.findall(r'<script\b[^>]*>(.*?)</script>',body,re.I|re.S):
        check_script(script,p)
    need('related-guides' not in body and 'Related guides' not in body,'Removed guide section on '+p)
    if syntax_counts.get(p):
        try:
            syntax_format.rendered(body,sum(syntax_counts[p]))
        except AssertionError as error:
            raise AssertionError(f'{p} — {error}') from error
    need(re.findall(r'<link rel="canonical" href="([^"]+)"',body)==[canonical(p)],'Canonical '+p)
    need('noindex' not in body and 'Liquid error' not in body,'Non-indexable '+p)
    if pages[p]:
        env,key=pages[p]
        edition_root=topics['wiki.home'][env].lstrip('/').removesuffix('index.html')
        need(re.findall(r'<body\b[^>]*\bdata-release="([^"]+)"',body)==[base+edition_root],
             'Wrong search and catalog root '+p)
        picker=body.partition('class="version-picker"')[2].partition('</details>')[0]
        if env in current_versions:
            need('Latest for ' in picker,'Missing current version label '+p)
        title=re.findall('<h1>(.*?)</h1>',body)
        need(len(title)==1,'Heading '+p)
        title=html.unescape(re.sub('<[^>]+>','',title[0])).strip()
        need(title.casefold() not in titles[env], 'Duplicate title '+p)
        titles[env][title.casefold()]=p
        homes={base+url.lstrip('/').removesuffix('index.html') for url in topics['wiki.home'].values()}
        need(sorted(re.findall(r'href="([^"]+)"',picker))==sorted(homes|{base}),'Incorrect edition links '+p)
        if '/addons/' in p and not p.endswith('/addons/index.html'):
            addon=p.split('/addons/')[1].split('/')[0]
            need(key.startswith('addon.'+addon+'.'),'Wrong addon folder '+p)
        # GitHub Pages adds Rouge highlighting spans. Literal tags in code are still escaped here.
        hashes=[hashlib.sha256(html.unescape(re.sub(r'</?span\b[^>]*>', '', x)).encode()).hexdigest()
                for x in re.findall(r'<pre[^>]*>\s*<code[^>]*>(.*?)</code>\s*</pre>',body,re.S)]
        need(hashes==records[env][key].get('code_hashes',[]),'Code drift '+p)
    ids=re.findall(r'\sid="([^"]+)"',body)
    need(len(set(ids))==len(ids),'Duplicate fragment '+p)
    anchors[p]=set(ids)
    for match in re.finditer(r'\s(?:href|src)="([^"]+)"',body):
        link=match.group(1)
        u=urlsplit(urljoin(origin+base+p,html.unescape(link)))
        if u.netloc!='blockandbyte.github.io':continue
        q=local(u.path)
        if q not in pages:
            need((site/q).is_file(),'Missing asset or page '+p+' → '+q)
            continue
        if pages[p] and pages[q] and pages[p][0]!=pages[q][0]:
            need(body.index(picker) <= match.start() < body.index(picker)+len(picker)
                 and pages[q][1]=='wiki.home', 'Cross-edition link '+p+' → '+q)
        graph[p].add(q)
        if u.fragment:refs.append((p,q,unquote(u.fragment)))
need(advanced <= set(pages),'Missing Advanced Hackery guide')
for p in pages:
    if p in hubs:
        edition=p.removesuffix('tasks/advanced-hackery.html')
        expected={q for q in advanced if q.startswith(edition)}
        need(graph[p]&advanced == expected,'Incorrect Advanced Hackery directory '+p)
    elif p not in advanced:
        need(not graph[p]&advanced,'Outside link to Advanced Hackery article '+p+' '+str(graph[p]&advanced))
for p,q,key in refs:
    need(key in anchors[q],p+' → '+q+'#'+key)
seen=set()
stack=['index.html']
while stack:
    p=stack.pop()
    if p not in seen:
        seen.add(p)
        stack.extend(graph[p]-seen)
need(seen==set(pages),'Orphans '+str(sorted(set(pages)-seen)[:12]))
for env,entries in titles.items():
    # Compare both project folders and legacy filename families. Similarity is advisory.
    pairs=set()
    for left,right in [('kubecurios/','kubejs-curios/'),('kubethaum/','kubejs-thaumaturge/'),('/thaum-','/thaumaturge-')]:
        group=lambda name:[(title,p) for title,p in entries.items() if '/addons/' in p and name in p]
        for a,p in group(left):
            for b,q in group(right):
                if (a,b)==('kubecurios','kubejscurios'):continue  # Official project names
                if SequenceMatcher(None,a,b).ratio()>=.78:pairs.add((p,q))
    for p,q in sorted(pairs):print('::warning::Check similar addon titles',p,q)
print(len(pages),'canonical pages,',len(refs),'fragment links. All reachable.')
