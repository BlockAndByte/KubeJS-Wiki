const root = new URL(document.body.dataset.release, location.origin);

const search = document.querySelector("#search");
const results = document.querySelector("#results");
const sidebar = document.querySelector("#sidebar");

const formerSections = {
  "script-types": "index.html",
  "startup-registry": "startup/add-item.html",
  shapeless: "server/add-shapeless-recipe.html",
  shaped: "server/add-shaped-recipe.html",
  "block-entity": "server/handle-block-entity-tick.html",
  "web-api": "verification/index.html",
  gametest: "verification/gametest.html",
};
const current = location.pathname.slice(root.pathname.length) || "index.html";
const currentPage = current.endsWith("/") ? current + "index.html" : current;
const formerPage = formerSections[location.hash.slice(1)];
if (currentPage === "index.html" && formerPage) {
  location.replace(new URL(formerPage, root));
}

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
    for(const value of values)select.add(new Option(names[value]||value,value));
    select.onchange=renderResults;
    facets[key]=select;
    filters.append(select);
  }
  const clear=node("button","Clear filters");
  clear.type="button";
  clear.onclick=()=>{for(const f of Object.values(facets))f.value=""; search.value="";search.focus();renderResults()};
  filters.append(clear);
}
function browse(goal) {
  for(const f of Object.values(facets))f.value="";
  facets.goal.value=goal;
  search.value="";
  search.focus();
  renderResults();
}
// Restore the tree before measuring its scroll position. Keep direct links
// free to open the article's default branch, and keep each tab independent.
const railKey = "wiki-rail:" + root.pathname;
function readRail() {
  try {
    const pending = JSON.parse(sessionStorage.getItem(railKey));
    sessionStorage.removeItem(railKey);
    const saved = history.state?.wikiRail ??
      (pending?.path === location.pathname ? pending.state : null);
    if (Number.isFinite(saved?.top) && Array.isArray(saved.branches))
      return {top: saved.top, branches: new Map(saved.branches)};
  } catch {} // Storage can be disabled.
  return {top: 0, branches: new Map()};
}
const railState = readRail();
function captureRail() {
  
  for (const item of sidebar.querySelectorAll("details[data-menu]"))
    railState.branches.set(item.dataset.menu, item.open);
  if (!nav.hidden) railState.top = nav.scrollTop;
  return {top: railState.top, branches: [...railState.branches]};
}
function renderSidebar() {
  for(const section of sidebar.querySelectorAll("details[data-menu]")) {
    const open=railState.branches.get(section.dataset.menu);
    if(open!==undefined && !section.querySelector("[aria-current]"))section.open=open;
  }
}
function renderResults() {
  hits.replaceChildren();
  const terms=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if(!catalog){
    results.hidden=!terms.length;
    hits.textContent=searchUnavailable?"Search unavailable. Use the folder links.":"Loading search…";
    return;
  }
  const {goal,sides,mod,status}=Object.fromEntries(Object.entries(facets).map(([k,v])=>[k,v.value]));
  results.hidden=!(terms.length||goal||sides||mod||status||document.activeElement===search||filters.contains(document.activeElement));
  if(results.hidden)return;
  // A folder alone browses core guides. An explicit addon filter can narrow by side.
  const addonFilter = goal==="Use addons" || Object.hasOwn(catalog.addons,mod);
  const matches=pages.filter(p=>
    (!sides || addonFilter || !isAddon(p)) &&
    (!goal||goalsFor(p).includes(goal)) && (!sides||p.sides.includes(sides)) &&
    (!mod||p.mod===mod) && (!status||(status==="With issues"?p.issues:p.status===status)) &&
    terms.every(t=>p.words.includes(t)));
  const score=p=>(p.title.toLowerCase()===terms.join(" ")?-5:0)+(p.status==="Coming Soon"?100:0)+(p.title===p.mod?-1:0)+terms.filter(t=>!p.title.toLowerCase().includes(t)).length;
  matches.sort((a,b)=>score(a)-score(b)||byTitle(a,b));
  hits.append(node("small",matches.length?matches.length+" results":"No matching pages."));
  let offset=0;
  function more(){
    for(const p of matches.slice(offset,offset+40)){
      const a=pageLink(p.path,p.title);
      a.append(node("small",[p.status,p.topic,...p.sides.map(s=>names[s])].join(" · ")));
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
const folderPages=folder=>pages.filter(p=>catalog.goals[p.goal] && p.status!=="Coming Soon" &&
  !isAddon(p) && p.sides.includes(folder) && p.path!=="get-started/script-folders.html");
function folderDirectory(folder){
  const list=article.querySelector("#articles ~ ul.articles");
  if(!list)return;
  const groups=new Map();
  for(const p of folderPages(folder).sort(byTitle)){
    if(!groups.has(p.topic))groups.set(p.topic,[]);
    groups.get(p.topic).push(p);
  }
  const directory=node("div","","folder-directory");
  for(const [topic,items] of [...groups].sort(([a],[b])=>alphabetical.compare(a,b))){
    const section=node("details"), summary=node("summary",topic);
    summary.append(node("small",String(items.length)));
    const links=node("ul");
    for(const p of items){
      const row=node("li");
      row.append(pageLink(p.path,p.title));
      links.append(row);
    }
    section.append(summary,links);
    directory.append(section);
  }
  if(!directory.childElementCount)return;
  const old=article.querySelector(".local-filter");
  const filter=old.cloneNode(true);
  filter.value=old.value;
  old.replaceWith(filter);
  list.replaceWith(directory);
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
  filter.addEventListener("input",applyFilter);
  applyFilter();
}
function decorate(){
  const p=pages.find(x=>x.path===currentPage);
  if(!p)return;
  // Cards and guide metadata already exist in the rendered HTML.
  // Keep normal Markdown destinations until the filter catalog is ready.
  for(const link of article.querySelectorAll(".task-grid a")){
    const goal=link.querySelector("strong")?.textContent.trim();
    if(!catalog.goals[goal] || goal==="Use addons") continue;
    link.setAttribute("aria-controls","results");
    link.addEventListener("click",event=>{
      if(event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
      event.preventDefault();
      browse(goal);
    });
  }
  for(const button of article.querySelectorAll(".guide-meta button[data-goal]")){
    button.addEventListener("click",()=>browse(button.dataset.goal));
  }
  const folder=currentPage.split("/")[0];
  if(names[folder] && currentPage===folder+"/index.html")folderDirectory(folder);
  if(currentPage==="addons/index.html"){
    article.classList.add("addon-directory");
    for(const heading of article.querySelectorAll("h3")){
      const project=catalog.addons[heading.textContent.trim()];
      if(!project)continue;
      const anchor=node("span");
      anchor.id=project.id;
      if(heading.id!==anchor.id)heading.prepend(anchor);
    }
    if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
}
renderSidebar();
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
    p.words=[p.title,p.text,p.topic,p.mod,...p.events,...goalsFor(p)].join(" ").toLowerCase();
    return p;
  });
  catalog=data;
  setupFilters();
  decorate();
  renderResults();

}).catch(error=>{
  console.error(error);
  searchUnavailable=true;
  catalog=null;
  renderSidebar();
  renderResults();
});

const nav = document.querySelector("#rail");
const menu = document.querySelector("#menu");
const mobile = matchMedia("(max-width: 850px)");
nav.addEventListener("click", event => {
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || link.origin !== location.origin) return;
  try {
    sessionStorage.setItem(railKey, JSON.stringify({path: link.pathname, state: captureRail()}));
  } catch {}
});
window.addEventListener("pagehide", () => {

  try {
    history.replaceState({...history.state, wikiRail: captureRail()}, "");
  } catch {}
});
function setMenu(open) {
  if (!open && !nav.hidden ) railState.top = nav.scrollTop;
  const wasHidden = nav.hidden;
  nav.hidden = !open;
  if (open && wasHidden ) nav.scrollTop = railState.top;
  menu.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("nav-closed", !open);
}
setMenu(!mobile.matches);
if (!nav.hidden) nav.scrollTop=railState.top;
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
if (currentPage === "get-started/script-folders.html") {
  article.classList.add("script-folder-guide");
  for (const table of article.querySelectorAll("table")) {
    const scroll = document.createElement("div");
    scroll.className = "table-scroll";
    scroll.tabIndex = 0;
    scroll.setAttribute("role", "region");
    scroll.setAttribute("aria-label", "Script folders table");
    table.before(scroll);
    scroll.append(table);
  }
}
if (currentPage === "startup/attribute-reference.html") {
  const table = article.querySelector("table");
  if (table) {
    const scroll = document.createElement("div");
    scroll.className = "table-scroll";
    scroll.tabIndex = 0;
    scroll.setAttribute("role", "region");
    scroll.setAttribute("aria-label", "Vanilla Minecraft attributes");
    table.before(scroll);
    scroll.append(table);
  }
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
  copy.textContent = "Copy";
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
    setTimeout(() => { copy.textContent = "Copy"; }, 1700);
  });
  wrapper.append(copy);
}
for (const title of article.querySelectorAll("h2,h3")) {
  if (title.textContent.trim() === "Issues") title.classList.add("issue-title");
}
if (document.body.classList.contains("home")) {
  const actions = article.querySelectorAll(":scope > p")[1];
  if (actions) actions.classList.add("actions");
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
if (document.body.classList.contains("directory")) {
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
if (!document.body.classList.contains("directory")) {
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
      if (/StartupEvents\./.test(code.textContent)) folder = "startup";
      else if (/ClientEvents\./.test(code.textContent)) folder = "client";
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
    snippet.prepend(toolbar);
  }
}

