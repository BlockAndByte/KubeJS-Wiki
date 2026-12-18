const fs=require('node:fs'),assert=require('node:assert/strict')
const dir=__dirname+'/../26.1.2/neoforge/'
const src=fs.readFileSync(__dirname+'/../search.js','utf8')
const methods=src.slice(src.indexOf('const alphabetical'),src.indexOf('const node ='))+src.slice(src.indexOf('function queryTerms'),src.indexOf('function renderResults'))
const {rankPages,prepareSearch,queryTerms}=require('node:vm').runInNewContext(methods+';({rankPages,prepareSearch,queryTerms})')
const catalog=require(dir+'catalog.json')
const pages=require(dir+'search-index.json').map(e=>prepareSearch({...e,...catalog.pages[e.path]}))
const find=(q,filters={})=>rankPages(pages,queryTerms(q),filters,catalog)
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
