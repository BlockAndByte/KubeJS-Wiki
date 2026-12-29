const fs=require('node:fs'),assert=require('node:assert/strict')
const roots=require('../_data/topic_map.json')['wiki.home']
const src=fs.readFileSync(__dirname+'/../search.js','utf8')
const methods=src.slice(src.indexOf('const alphabetical'),src.indexOf('const node ='))+src.slice(src.indexOf('function queryTerms'),src.indexOf('function renderResults'))
const {rankPages,prepareSearch,queryTerms}=require('node:vm').runInNewContext(methods+';({rankPages,prepareSearch,queryTerms})')
for(const [env,home] of Object.entries(roots)){
const dir=__dirname+'/..'+home.replace(/index[.]html$/,'')
const catalog=require(dir+'catalog.json')
const pages=require(dir+'search-index.json').map(e=>prepareSearch({...e,...catalog.pages[e.path]}))
const find=(q,filters={})=>rankPages(pages,queryTerms(q),filters,catalog)
assert.equal(pages.length,Object.keys(catalog.pages).length)
assert(!find('').some(p=>p.advanced),'Advanced Hackery articles must stay out of global results')
assert.equal(find('Advanced Hackery').some(p=>p.path==='tasks/advanced-hackery.html'),pages.some(p=>p.advanced))
for(const mod of new Set(pages.filter(p=>p.path.startsWith('addons/')&&p.mod!=='General').map(p=>p.mod))){
 const hits=find('',{mod,goal:'Use addons'})
 assert(hits.length&&hits.every(p=>p.mod===mod),env+' '+mod)
}
const shaped=find('event.shaped(output, pattern, key)')[0]
assert(shaped?.title==='Add a shaped recipe',env+' '+shaped?.title)
assert(shaped.signatures.some(s=>s.text.includes('event.shaped(')) && shaped.description, env+' missing result preview')
const fixture = [
 {title:'A reference',text:'The example mentions event.testCall().'},
 {title:'Z reference',text:'## Syntax\n\n`event.testCall(value)`\n\n## What it does\n\nReads the value.'}
].map(e=>prepareSearch({...pages[0],...e,summary:''}))
assert.equal(rankPages(fixture,queryTerms('event.testCall()'),{},catalog)[0].title,'Z reference')
assert.equal(fixture[1].description,'Reads the value.')
if(env!=='mc_26_1_2_neoforge')continue
for(const q of ['event.shaped','return an item','return bucket','getEquippedStack','KubeUI.builder','how do I add a shaped recipe','workbench','chestpiece','durability','remove recipe']){
 const hits=find(q); console.log(q,hits.length,hits.slice(0,2).map(p=>p.title).join(' / '))
}

for(const [query,slug] of Object.entries({
 'event.shaped()':'add-shaped-recipe','return an item':'return-an-item-from-crafting',
 'getEquippedStack':'kubejs-curios-equipment','KubeUI.builder':'kubeui-screens',
 'how do I add a shaped recipe':'add-shaped-recipe','remove recipe':'remove-recipe'
}))assert(find(query)[0].path.endsWith('/'+slug+'.html'),query)
for(const [text,filters] of [['',{sides:'server'}],['',{sides:'client',mod:'KubeUI'}],['',{goal:'Use addons',status:'With issues'}],['',{status:'Example',mod:'KubeJSCurios'}]]){
 const hits=find(text,filters); assert(hits.length)
 for(const p of hits){
  if(filters.sides)assert(p.sides.includes(filters.sides))
  if(filters.mod)assert.equal(p.mod,filters.mod)
  if(filters.sides&&!filters.mod)assert(!p.path.startsWith('addons/'))
  if(filters.goal)assert.equal(p.goal,filters.goal)
  if(filters.status)assert(filters.status==='With issues'?p.issues:p.status===filters.status)
 }
}
console.log('Ranking and filter checks passed')

}
