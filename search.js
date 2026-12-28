const root = new URL(document.body.dataset.release, location.origin);

const search = document.querySelector("#search");
const results = document.querySelector("#results");
const sidebar = document.querySelector("#sidebar");

const current = location.pathname.slice(root.pathname.length) || "index.html";
const currentPage = current.endsWith("/") ? current + "index.html" : current;
let pages = [];
let searchUnavailable = false;

function pageLink(path, title) {
  const link = document.createElement("a");
  link.href = new URL(path, root);
  link.textContent = title;
  if (path === currentPage) link.setAttribute("aria-current", "page");
  return link;
}

const alphabetical = new Intl.Collator("en", { sensitivity: "base", numeric: true });

const byTitle = (a,b) => alphabetical.compare(a.title,b.title);
const isAddon = p => p.path.startsWith("addons/");
const goalsFor = p => isAddon(p) ? [p.goal] : [p.goal,...p.also];
const node = (tag, text, cls) => {
  const el=document.createElement(tag);
  if (text) el.textContent=text;
  if (cls) el.className=cls;
  return el;
};
let catalog;
const facets = {};
const filters = node("div", "", "facets");
const hits = node("div");
results.append(filters,hits);
const names = {startup:"Startup scripts",server:"Server scripts",client:"Client scripts"};
function setupFilters() {
  for (const [key, label, values] of [
    ["goal","All tasks",Object.keys(catalog.goals)],
    ["sides","All folders",Object.keys(names)],
    ["mod","All sources",[...new Set(pages.map(p=>p.mod))].sort()],
    ["status","All articles",["Example","Reference","Coming Soon","With issues"]]
  ]) {
    const select=node("select");
    select.setAttribute("aria-label",label);
    select.add(new Option(label,""));
    for(const value of values)select.add(new Option(names[value]||(value==="Get started"?"Get started with KubeJS":value),value));
    select.onchange=renderResults;
    facets[key]=select;
    filters.append(select);
  }
  const clear=node("button","Clear filters");
  clear.type="button";
  clear.onclick=()=>{for(const f of Object.values(facets))f.value=""; search.value="";search.focus();renderResults()};
  filters.append(clear);
}
// Keep scroll positions within a section, independently for each tab.
const railKey = 'wiki-rail:' + root.pathname + ':' + sidebar.dataset.scope;
function readRail() {
  try {
    const saved = Number(sessionStorage.getItem(railKey));
    if (Number.isFinite(saved)) return saved;
  } catch {}
  return 0;
}
let railTop = readRail();
function queryTerms(value) {
  const words=value.toLowerCase().replace(/([\w$.]+)\([^()]*\)/g,"$1").replace(/^`|`$/g,"").trim().split(/\s+/).filter(Boolean);
  const meaningful=words.filter(w=>!/^(a|an|the|how|do|i|to|in|with|for|my|can|is|of)$/.test(w));
  const aliases={workbench:"crafting",chestpiece:"chestplate",buckets:"bucket",recipes:"recipe"};
  return (meaningful.length?meaningful:words).map(w=>Object.hasOwn(aliases,w)?aliases[w]:w);
}
function searchDescription(p) {
  const section=p.text.match(/^#{2,3} What it does\s*\n+([^\n]+)/mi);
  const intro=p.text.split(/^## /m)[0].split(/\n+/).find(line=>
    line.length>32 && !/^(Save |Load |Requires |Restart |\*\*Folder|[>{|#])/.test(line));
  const text=(p.summary || section?.[1] || intro || "").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1")
    .replace(/<[^>]+>|\*\*|`/g,"").trim();
  if(!text || /^[|#{>]/.test(text))return "";
  return text.length>155 ? text.slice(0,152).replace(/\s+\S*$/,"")+"…" : text;
}
function signatureFor(p,terms){
  return p.signatures.find(s=>terms.some(t=>s.methods.includes(t)))?.text || p.signatures[0]?.text;
}
function prepareSearch(p){
  p.description=searchDescription(p);
  p.signatures=[];
  for (const section of p.text.matchAll(/^#{2,3} Syntax *\n([\s\S]*?)(?=^#{2,3} |(?![\s\S]))/gm)){
    for(const match of section[1].matchAll(/^`([^`\n]+\))` *$/gm)){
      const text=match[1], methods=[];
      for(const call of text.toLowerCase().matchAll(/([\w$.]+)\(/g)){
        const name=call[1].replace(/^\./,"");
        methods.push(name,name.split(".").pop());
      }
      p.signatures.push({text,methods});
    }
  }
  // Exclude JavaScript return statements when matching prose.
  const prose=p.text.replace(/^\s*return\b/gm,"");
  p.words=[p.title,p.description,prose,p.topic,p.mod,...p.events,...goalsFor(p)].join(" ").toLowerCase();
  p.methods=new Set(Array.from(p.text.matchAll(/([\w$.]+)\s*\(/g),m=>m[1].toLowerCase()));
  p.heading=queryTerms(p.title).join(" ");
  return p;
}
function rankPages(pages,terms,{goal,sides,mod,status},catalog){
  const addonFilter = goal==="Use addons" || Object.hasOwn(catalog.addons,mod);
  const matches=pages.filter(p=>
    !p.advanced &&
    (!sides || addonFilter || !isAddon(p)) &&
    (!goal||goalsFor(p).includes(goal)) && (!sides||p.sides.includes(sides)) &&
    (!mod||p.mod===mod) && (!status||(status==="With issues"?p.issues:p.status===status)) &&
    terms.every(t=>p.words.includes(t)));
  const phrase=terms.join(" ");
  function score(p){
    let points=p.status==="Coming Soon"?-100:0;
    if(p.heading===phrase)points+=70;
    else if(phrase && p.heading.includes(phrase))points+=30;
    for(const t of terms){
      if(p.heading.split(" ").includes(t))points+=12;
      if(p.methods.has(t))points+=20;
      const main=p.signatures.findIndex(s=>s.methods.includes(t));
      if(main>=0 && (t.includes(".") || (terms.length===1 && !/^(item|crafting|recipe|block|player|server|client|add|remove|create|set|get|custom|id|name|type|value)$/.test(t)))){
        points+=55;
        if(main===0)points+=10;
        if(p.signatures[main].text.toLowerCase().startsWith(t+"("))points+=12;
        const method=t.split(".").pop().replace(/_+/g," ");
        if(p.heading.split(" ").includes(method))points+=20;
        if(p.heading.startsWith("add "+method+" "))points+=8;
      }
      if(p.events.some(e=>e.toLowerCase()===t))points+=8;
    }
    if(p.title===p.mod)points++;
    return points;
  }
  const scores=new Map(matches.map(p=>[p,score(p)]));
  return matches.sort((a,b)=>scores.get(b)-scores.get(a)||byTitle(a,b));
}
function renderResults() {
  hits.replaceChildren();
  const terms=queryTerms(search.value);
  if(!catalog){
    results.hidden=!terms.length;
    hits.textContent=searchUnavailable?"Search unavailable. Use the folder links.":"Loading search…";
    return;
  }
  const {goal,sides,mod,status}=Object.fromEntries(Object.entries(facets).map(([k,v])=>[k,v.value]));
  results.hidden=!(terms.length||goal||sides||mod||status||document.activeElement===search||filters.contains(document.activeElement));
  if(results.hidden)return;
  const matches=rankPages(pages,terms,{goal,sides,mod,status},catalog);
  hits.append(node("small",matches.length?matches.length+(matches.length===1?" result":" results"):"No matching pages."));
  let offset=0;
  function more(){
    for(const p of matches.slice(offset,offset+40)){
      const a=pageLink(p.path,p.title);
      const signature=signatureFor(p,terms);
      if(signature)a.append(node("code",signature,"hit-signature"));
      if(p.description)a.append(node("span",p.description,"hit-description"));
      const source=isAddon(p)?p.mod:(["Core","General","KubeJS"].includes(p.mod)?"Core KubeJS":p.mod);
      a.append(node("small",[...p.sides.map(s=>names[s]),source,p.status,p.issues?"Issues":""].filter(Boolean).join(" · ")));
      hits.append(a);
    }
    offset+=40;
    if(matches.length>offset){
      const next=node("button","Show more");
      next.type="button";
      next.onclick=()=>{next.remove();more()};
      hits.append(next);
    }
  }
  more();
  results.scrollTop=0;
}
function folderDirectory(){
  const heading=article.querySelector('#articles');
  if(!heading)return;
  const directory=node('div','','folder-directory');
  const filter=node('input','','local-filter');
  filter.type='search';
  filter.placeholder='Search articles';
  filter.setAttribute('aria-label','Search articles in this section');
  for(const title of article.querySelectorAll('#articles ~ h3')){
    const links=title.nextElementSibling;
    if(!links?.matches('ul'))continue;
    const section=node('details'), summary=node('summary',title.textContent);
    section.id=title.id;
    summary.append(node('small',String(links.children.length)));
    section.append(summary,links);
    directory.append(section);
    title.remove();
  }
  if(!directory.childElementCount)return;
  heading.after(filter,directory);
  const empty=node("p","No matching articles.");
  directory.after(empty);
  let saved;
  function applyFilter(){
    const term=filter.value.trim().toLowerCase();
    if(term && !saved)saved=new Set(directory.querySelectorAll("details[open]"));
    let matches=0;
    for(const section of directory.children){
      const heading=section.querySelector("summary");
      const topicMatch=heading.firstChild.textContent.toLowerCase().includes(term);
      let count=0;
      for(const row of section.querySelectorAll("li")){
        row.hidden=!topicMatch&&!row.textContent.toLowerCase().includes(term);
        if(!row.hidden)count++;
      }
      heading.querySelector("small").textContent=String(count);
      section.hidden=!count;
      section.open=term?!!count:!!saved?.has(section);
      matches+=count;
    }
    if(!term)saved=null;
    empty.hidden=matches>0;
  }
  filter.addEventListener('input',applyFilter);
  applyFilter();
  function reveal(){
    const section=document.getElementById(location.hash.slice(1));
    if(!section || !directory.contains(section))return;
    filter.value='';
    applyFilter();
    section.open=true;
    section.scrollIntoView();
  }
  window.addEventListener('hashchange',reveal);
  reveal();
}
function revealAddon(){
  const target=document.getElementById(location.hash.slice(1));
  if(target?.matches('details.addon-group')){
    target.open=true;
    target.scrollIntoView();
  }
}
if(currentPage==="addons/index.html"){
  revealAddon();
  window.addEventListener('hashchange',revealAddon);
}
search.addEventListener("input", renderResults);
document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  results.querySelector("a")?.focus();
});
const revision=new URL(document.currentScript.src).search;
Promise.all(["search-index.json","catalog.json"].map(async file=>{
  const response=await fetch(new URL(file+revision,root));
  if(!response.ok)throw new Error(file);
  return response.json();
})).then(([entries,data])=>{
  pages=entries.map(entry=>{
    const p={...entry,...data.pages[entry.path]};
    return prepareSearch(p);
  });
  catalog=data;
  setupFilters();
  if(currentPage==="addons/index.html"){
    for(const group of article.querySelectorAll(".addon-group")){
      const name=group.querySelector("summary").firstChild.textContent.trim();
      if(catalog.addons[name]?.id===location.hash.slice(1) && group.id!==location.hash.slice(1)){
        group.open=true;
        group.scrollIntoView();
      }
    }
  }
  renderResults();

}).catch(error=>{
  console.error(error);
  searchUnavailable=true;
  catalog=null;
  renderResults();
});

const nav = document.querySelector("#rail");
const menu = document.querySelector("#menu");
const mobile = matchMedia("(max-width: 850px)");
function saveRail(){
  if (!nav.hidden) railTop=nav.scrollTop;
  try {sessionStorage.setItem(railKey,String(railTop));} catch {}
}
nav.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(!link||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  saveRail();
  if(mobile.matches)setMenu(false);
  if(link.hash && link.pathname===location.pathname && link.hash===location.hash){
    const target=document.getElementById(link.hash.slice(1));
    if(target?.matches('details'))target.open=true;
  }
});
window.addEventListener('pagehide',saveRail);
function setMenu(open) {
  if (!open && !nav.hidden ) railTop = nav.scrollTop;

  nav.hidden = !open;

  menu.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("nav-closed", !open);
  if (open) {
    nav.scrollTop = railTop;
    revealCurrent();
  }
}
setMenu(!mobile.matches);
function revealCurrent() {
  const active = nav.querySelector('[aria-current="page"]');
  if (nav.hidden || !active) return;
  const frame = nav.getBoundingClientRect();
  const item = active.getBoundingClientRect();
  if (item.top < frame.top || item.bottom > frame.bottom) {
    nav.scrollTop += item.top - frame.top - (nav.clientHeight - item.height) / 2;
  }
}
new ResizeObserver(revealCurrent).observe(nav);
mobile.addEventListener("change", () => setMenu(!mobile.matches));
menu.addEventListener("click", () => setMenu(nav.hidden));
document.querySelector("#theme").addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("wiki-theme", theme); } catch {}
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    results.hidden = true;
    if (mobile.matches) setMenu(false);
    search.blur();
  }
  if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.matches("input, textarea, select, [contenteditable]")) {
    e.preventDefault();
    search.focus();
  }
});
document.addEventListener("click", e => {
  if (!e.target.closest("#search-form, .task-grid, .guide-meta")) results.hidden = true;
  if (mobile.matches && !e.target.closest("nav, #menu")) setMenu(false);
  if (!e.target.closest(".version-picker")) document.querySelector(".version-picker").open = false;
});
search.addEventListener("focus", renderResults);
search.addEventListener("click", renderResults);
document.querySelector("#search-form").addEventListener("focusout",()=>setTimeout(()=>{
  if(!document.activeElement.closest("#search-form")) results.hidden=true;
},0));

const article = document.querySelector("article");
// Keep the cue in sync with resizing, expanded values and horizontal scrolling.
function watchOverflow(panel, hint, wrap) {
  function update() {
    const end = panel.scrollWidth - panel.clientWidth;
    const left = panel.scrollLeft > 1;
    const right = end - panel.scrollLeft > 1;
    hint.hidden = !left && !right;
    hint.textContent = left && right ? "← Scroll →" : left ? "← Scroll" : "Scroll →";
    panel.tabIndex = end > 1 ? 0 : -1;
    if (wrap) wrap.hidden = end <= 1 && !panel.classList.contains("wrapped");
  }
  panel.addEventListener("scroll", update, {passive:true});
  const observer = new ResizeObserver(update);
  observer.observe(panel);
  if (!wrap) observer.observe(panel.querySelector("table"));
  update();
  return update;
}

for (const table of article.querySelectorAll("table")) {
  const labels = Array.from(table.tHead?.rows[0]?.cells || [], cell => cell.textContent.trim());
  if (labels[0] === "Argument") {
    table.classList.add("syntax-table");
    for (const row of table.tBodies[0]?.rows || []) {
      for (const cell of row.cells) cell.dataset.label = labels[cell.cellIndex];
    }
  }
  const scroll = node("div", "", "table-scroll");
  const hint = node("div", "", "scroll-hint");
  scroll.setAttribute("role", "region");
  scroll.setAttribute("aria-label", labels.join(", ") || "Reference table");
  table.before(hint, scroll);
  scroll.append(table);
  watchOverflow(scroll, hint);
}
for (const code of article.querySelectorAll("pre > code")) {
  const language = code.closest('[class*="language-"]');
  if (!language) code.classList.add("language-javascript");
  const pre = code.parentElement;
  const wrapper = document.createElement("div");
  wrapper.className = "snippet";
  pre.before(wrapper);
  wrapper.append(pre);
  const copy = document.createElement("button");
  copy.className = "copy";
  copy.textContent = "Copy code";
  copy.setAttribute("aria-label", "Copy code");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      copy.textContent = "Selected";
    }
    setTimeout(() => { copy.textContent = "Copy code"; }, 1700);
  });
  wrapper.append(copy);
}
for (const title of article.querySelectorAll("h2,h3")) {
  if (title.textContent.trim() === "Issues") title.classList.add("issue-title");
}
if (document.body.classList.contains("home")) {
  const cards = document.createElement("div");
  cards.className = "cards";
  const recommended = article.querySelector("#find-a-task");
  if (recommended) {
    recommended.after(cards);
    while (cards.nextElementSibling?.matches("h3")) {
      const heading = cards.nextElementSibling;
      const description = heading.nextElementSibling;
      const card = document.createElement("div");
      card.append(heading);
      if (description?.matches("p")) card.append(description);
      cards.append(card);
    }
  }
}
if (names[currentPage.split("/")[0]] && currentPage.endsWith("/index.html")) folderDirectory();
else if (document.body.classList.contains("directory")) {
  const heading = article.querySelector("#articles");
  if (heading?.nextElementSibling?.matches("ul")) {
    const list = heading.nextElementSibling;
    const filter = document.createElement("input");
    filter.type = "search";
    filter.placeholder = "Search articles";
    filter.setAttribute("aria-label", "Search articles in this section");
    filter.className = "local-filter";
    list.before(filter);
    list.classList.add("articles");
    filter.addEventListener("input", () => {
      for (const item of list.children) item.hidden = !item.textContent.toLowerCase().includes(filter.value.trim().toLowerCase());
    });
  }
}

// Give each example a file location and keep the existing code-copy button.
{
  const snippets = [...article.querySelectorAll(".snippet")];
  const folderPattern = /kubejs\/(startup|server|client)_scripts\//;
  const slug = currentPage.split("/").at(-1).replace(/\.html$/, "");
  const articleFolder = currentPage.split("/")[0];
  for (const [index, snippet] of snippets.entries()) {
    const code = snippet.querySelector("code");
    const language = code.closest('[class*="language-"]')?.className || "";
    const javascript = language.includes("javascript") || language.includes("language-js");
    let explicitPath = null;
    for (const paragraph of article.querySelectorAll("p")) {
      if (!(paragraph.compareDocumentPosition(snippet) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
      const match = paragraph.textContent.match(/kubejs\/(startup|server|client)_scripts\/[\w.-]+\.js/);
      if (match) explicitPath = match[0];
    }
    let folder = null;
    if (javascript) {
      for (const paragraph of article.querySelectorAll("p")) {
        if (!(paragraph.compareDocumentPosition(snippet) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
        const match = paragraph.textContent.match(folderPattern);
        if (match) folder = match[1];
      }
      if (/StartupEvents\./.test(code.textContent)) folder ||= "startup";
      else if (/ClientEvents\./.test(code.textContent)) folder ||= "client";
      else if (/ServerEvents\.|BlockEvents\.|PlayerEvents\.|LevelEvents\./.test(code.textContent)) folder ||= "server";
      if (!folder && ["startup", "server", "client"].includes(articleFolder)) folder = articleFolder;
    }
    const toolbar = document.createElement("div");
    toolbar.className = "snippet-toolbar";
    const caption = document.createElement("code");
    if (javascript && folder) {
      if (explicitPath && !explicitPath.includes("/" + folder + "_scripts/")) explicitPath = null;
      const file = explicitPath || `kubejs/${folder}_scripts/${slug}${index ? "-" + (index + 1) : ""}.js`;
      caption.textContent = file;
      const copyPath = document.createElement("button");
      copyPath.type = "button";
      copyPath.textContent = "Copy path";
      copyPath.setAttribute("aria-label", "Copy script path");
      copyPath.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(file);
          copyPath.textContent = "Copied";
        } catch { copyPath.textContent = "Select path"; }
        setTimeout(() => { copyPath.textContent = "Copy path"; }, 1700);
      });
      toolbar.append(caption, copyPath);
    } else {
      caption.textContent = language.includes("powershell") ? "PowerShell" : language.includes("http") ? "HTTP request" : language.includes("java") ? "Java example" : "Example";
      toolbar.append(caption);
    }
    const pre = snippet.querySelector("pre");
    const wrap = node("button", "Wrap lines");
    wrap.type = "button";
    wrap.setAttribute("aria-pressed", "false");
    const hint = node("span", "", "scroll-hint");
    wrap.addEventListener("click", () => {
      wrap.setAttribute("aria-pressed", String(pre.classList.toggle("wrapped")));
      updateOverflow();
    });
    toolbar.append(wrap, snippet.querySelector(".copy"), hint);
    snippet.prepend(toolbar);
    const updateOverflow = watchOverflow(pre, hint, wrap);
  }
}

