const root = new URL(".", document.currentScript.src);

const search = document.querySelector("#search");
const results = document.querySelector("#results");
const sidebar = document.querySelector("#sidebar");
const folders = [
  ["get-started", "Get started with KubeJS"],
  ["scripting", "Scripting basics"],
  ["startup", "Startup scripts"],
  ["server", "Server scripts"],
  ["client", "Client scripts"],
  ["addons", "Addons"],
  ["verification", "Verification tools"],
];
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

function disclosure(key, title, open, openStates) {
  const details = document.createElement("details");
  details.dataset.menu = key;
  details.open = openStates.get(key) ?? open;

  const summary = document.createElement("summary");
  summary.setAttribute("role", "group");
  summary.tabIndex = -1;
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "nav-toggle";
  const label = typeof title === "string" ? title : title.textContent;
  const update = () => {
    toggle.setAttribute("aria-expanded", String(details.open));
    toggle.setAttribute("aria-label", (details.open ? "Collapse " : "Expand ") + label);
  };
  toggle.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    details.open = !details.open;
    update();
  });
  details.addEventListener("toggle", update);
  summary.append(toggle, title);
  if(typeof title==="string")summary.addEventListener("click",event=>{
    event.preventDefault();
    details.open=!details.open;
    update();
  });
  update();

  const children = document.createElement("div");
  children.className = "nav-children";
  details.append(summary, children);
  return { details, children };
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
  if (!catalog) return;
  for (const item of sidebar.querySelectorAll("details[data-menu]"))
    railState.branches.set(item.dataset.menu, item.open);
  if (!nav.hidden) railState.top = nav.scrollTop;
  return {top: railState.top, branches: [...railState.branches]};
}
function renderSidebar() {
  sidebar.replaceChildren();
  if(!catalog) {
    for(const [folder,title] of folders)sidebar.append(pageLink(folder+"/index.html",title));
    return;
  }
  const current=pages.find(p=>p.path===currentPage);
  function branch(parent,label,list,open=false,landing=null) {
    const menu=disclosure(label,landing?pageLink(landing,label):label,open,railState.branches);
    parent.append(menu.details);
    const fill=()=>{
      if(!menu.details.open||menu.children.childElementCount)return;
      const grouped=new Map();
      for(const p of list) {
        if(!grouped.has(p.topic))grouped.set(p.topic,[]);
        grouped.get(p.topic).push(p);
      }
      const order=t=>t==="Modifiers" && grouped.has("Specialized recipes")?"Specialized recipes 2":t;
      const topics=[...grouped].sort(([a],[b])=>alphabetical.compare(order(a),order(b)));
      for(const [topic,items] of topics) {
        const overview=items.find(p=>p.mod===topic && p.title===topic);
        const intro=overview?.path || (topic==="Scripting basics" && label==="Get started"?"scripting/index.html":null);
        const header=intro?pageLink(intro,topic):topic;
        const expand=open && (current?.topic===topic || currentPage===intro);
        const dst=topics.length===1 && !intro ? {children:menu.children} : disclosure(label+"/"+topic,header,expand,railState.branches);
        if(dst.details)menu.children.append(dst.details);
        for(const p of items.sort(byTitle)){
          if(p!==overview)dst.children.append(pageLink(p.path,p.title));
        }
      }
    };
    menu.details.addEventListener("toggle",fill);
    fill();
  }
  const active=pages.filter(p=>catalog.goals[p.goal] && p.status!=="Coming Soon");
  sidebar.append(node("strong","Browse by task","rail-label"));
  for(const goal of Object.keys(catalog.goals)) {
    const landing={"Get started":"get-started/index.html","Use addons":"addons/index.html","Test and troubleshoot":"verification/index.html"}[goal];
    branch(sidebar,goal,active.filter(p=>p.goal===goal),(current?.goal===goal&&current.status!=="Coming Soon")||currentPage===landing||(goal==="Get started"&&currentPage==="scripting/index.html"),landing);
  }
  sidebar.append(node("strong","Browse by folder","rail-label"));
  for(const [folder,label] of Object.entries(names))branch(sidebar,label,folderPages(folder),currentPage===folder+"/index.html",folder+"/index.html");

  const pending=pages.filter(p=>p.status==="Coming Soon");
  if(pending.length)branch(sidebar,"Coming Soon",pending,current?.status==="Coming Soon");
}
function renderResults() {
  hits.replaceChildren();
  const terms=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if(!catalog){
    results.hidden=!terms.length;
    hits.textContent=searchUnavailable?"Search unavailable. Use the folder links.":"Loading searchâ€¦";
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
  const score=p=>(p.status==="Coming Soon"?100:0)+(p.title===p.mod?-1:0)+terms.filter(t=>!p.title.toLowerCase().includes(t)).length;
  matches.sort((a,b)=>score(a)-score(b)||byTitle(a,b));
  hits.append(node("small",matches.length?matches.length+" results":"No matching pages."));
  let offset=0;
  function more(){
    for(const p of matches.slice(offset,offset+40)){
      const a=pageLink(p.path,p.title);
      a.append(node("small",[p.status,p.topic,...p.sides.map(s=>names[s])].join(" Â· ")));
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
  const h=article.querySelector("h1");
  if(currentPage==="index.html"){
    const intro=article.querySelector(":scope > p");
    intro.textContent="Choose a task to explore KubeJS for Minecraft 26.1.2 on NeoForge. Filter examples by script folder or addon.";
    const grid=node("div","","task-grid");
    for(const [goal,topics] of Object.entries(catalog.goals)){
      const b=node("button",goal);
      b.type="button";
      b.append(node("small",topics.slice(0,3).join(" Â· ")));
      b.onclick=()=>{if(goal==="Use addons")location.assign(new URL("addons/index.html",root));else browse(goal)};
      grid.append(b);
    }
    intro.after(grid);
    return;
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
  if(!catalog.goals[p.goal])return;
  const meta=node("div","","guide-meta");
  meta.setAttribute("aria-label","Guide details");
  for(const goal of goalsFor(p)){
    const b=node("button",goal);
    b.type="button";
    b.onclick=()=>{if(goal==="Use addons")location.assign(new URL("addons/index.html",root));else browse(goal)};
    meta.append(b);
  }
  meta.append(node("span",[...new Set([p.topic,p.mod,...p.sides.map(s=>names[s]),p.status])].join(" Â· ")));
  h.after(meta);
  const project=catalog.addons[p.mod];
  if(project){
    const links=node("section","","addon-resources");
    links.setAttribute("aria-label",p.mod+" project links");
    links.append(node("strong",p.mod+" resources"));
    const group=node("div");
    for(const [label,url] of Object.entries(project.links)){
      if(!url)continue;
      const a=node("a",label);
      a.href=url;
      group.append(a);
    }
    links.append(group);
    meta.after(links);
    const crumbs=document.querySelector(".crumbs");
    if(crumbs){
      crumbs.replaceChildren(pageLink("index.html","KubeJS Wiki")," / ",pageLink("addons/index.html","Addons")," / ");
      const overview=pages.find(x=>x.mod===p.mod && x.title===p.mod);
      if(p.title!==p.mod)crumbs.append(pageLink(overview?.path||"addons/index.html#"+project.id,p.mod)," / ");
      crumbs.append(node("span",p.title));
    }
  }
  const related=pages.filter(x=>isAddon(x)===isAddon(p) && x.topic===p.topic && x.path!==p.path && x.status!=="Coming Soon").sort(byTitle);
  if(related.length){
    let box=article.querySelector(".article-related div");
    if(!box){
      const section=node("section","","article-related");
      box=node("div");
      section.append(node("strong","Related guides"),box);
      article.append(section);
    }
    const i=related.findIndex(x=>byTitle(x,p)>0);
    for(const x of project?related:related.slice(Math.max(0,(i<0?related.length:i)-2),i<0?related.length:i+2)){
      const link=pageLink(x.path,x.title);
      if(![...box.children].some(a=>a.href===link.href))box.append(link);
    }
  }
}
function renderPageDetails() {
  const panel = document.querySelector("#page-details");
  if (!panel) return;

  const heading = document.createElement("h2");
  heading.textContent = "On this page";
  if (document.querySelector("article h2")) panel.append(heading);
  for (const title of document.querySelectorAll("main h2")) {
    const label = title.textContent.trim();
    title.id ||= label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const link = document.createElement("a");
    link.href = "#" + title.id;
    link.textContent = label;
    panel.append(link);
  }

  const source = document.createElement("a");
  source.className = "page-source";
  source.href = new URL(currentPage.replace(/\.html$/, ".md"), "https://github.com/BlockAndByte/KubeJS-Wiki/blob/main/");
  source.textContent = "View on GitHub";
  if (!document.querySelector('meta[name="robots"][content="noindex"]')) panel.append(source);
  panel.hidden = false;
  const outlineLinks = [...panel.querySelectorAll('a[href^="#"]')];
  if (outlineLinks.length > 1) {
    const outline = document.createElement("details");
    outline.className = "mobile-page-outline";
    const summary = document.createElement("summary");
    summary.textContent = "On this page";
    const links = document.createElement("div");
    for (const link of outlineLinks) links.append(link.cloneNode(true));
    outline.append(summary, links);
    const anchor = document.querySelector(".article-context") || document.querySelector("article h1");
    anchor.after(outline);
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
  renderSidebar();
  decorate();
  renderResults();
  if (!nav.hidden) nav.scrollTop = railState.top;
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
  if (!link || !catalog || event.defaultPrevented || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || link.origin !== location.origin) return;
  try {
    sessionStorage.setItem(railKey, JSON.stringify({path: link.pathname, state: captureRail()}));
  } catch {}
});
window.addEventListener("pagehide", () => {
  if (!catalog) return;
  try {
    history.replaceState({...history.state, wikiRail: captureRail()}, "");
  } catch {}
});
function setMenu(open) {
  if (!open && !nav.hidden && catalog) railState.top = nav.scrollTop;
  const wasHidden = nav.hidden;
  nav.hidden = !open;
  if (open && wasHidden && catalog) nav.scrollTop = railState.top;
  menu.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("nav-closed", !open);
}
setMenu(!mobile.matches);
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
  if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.matches("input, textarea")) {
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
  article.classList.add("attribute-reference");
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
  const contexts = [];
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
    let folder = ["startup", "server", "client"].includes(articleFolder) ? articleFolder : null;
    if (javascript && !folder) {
      for (const paragraph of article.querySelectorAll("p")) {
        if (!(paragraph.compareDocumentPosition(snippet) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
        const match = paragraph.textContent.match(folderPattern);
        if (match) folder = match[1];
      }
      if (/StartupEvents\./.test(code.textContent)) folder = "startup";
      else if (/ServerEvents\.|BlockEvents\.|PlayerEvents\.|LevelEvents\./.test(code.textContent)) folder ||= "server";
    }
    const toolbar = document.createElement("div");
    toolbar.className = "snippet-toolbar";
    const caption = document.createElement("code");
    if (javascript && folder) {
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
      contexts.push({folder, code: code.textContent});
    } else {
      caption.textContent = language.includes("powershell") ? "PowerShell" : language.includes("http") ? "HTTP request" : language.includes("java") ? "Java example" : "Example";
      toolbar.append(caption);
    }
    snippet.prepend(toolbar);
  }
  if (contexts.length) {
    const first = contexts[0];
    const panel = document.createElement("section");
    panel.className = "article-context";
    panel.setAttribute("aria-label", "Run this example");
    const label = document.createElement("strong");
    label.textContent = "Run this example";
    const instructions = document.createElement("p");
    instructions.textContent = first.folder === "startup" ? "Save the script in your instance and restart Minecraft." : first.folder === "client" ? "Save the script on the client and follow the steps below to run it." : /ServerEvents\.recipes|ServerEvents\.tags/.test(first.code) ? "Save the script, then run /reload in the world or on the server." : "Save the script and start the server or reopen the world. Then follow the steps below.";
    panel.append(label, instructions);
    const folderParagraph = [...article.querySelectorAll(":scope > p")].find(p => /^Folder\s+kubejs\//.test(p.textContent));
    if (folderParagraph) folderParagraph.replaceWith(panel);
    else article.querySelector("h1").after(panel);
    const related = document.createElement("section");
    related.className = "article-related";
    const heading = document.createElement("h2");
    heading.textContent = "Related guides";
    const links = document.createElement("div");
    const destinations = [["get-started/script-folders.html", "Choose a script folder"], ["scripting/index.html", "Scripting basics"], [first.folder + "/index.html", "Browse " + first.folder + " scripts"]];
    if (first.code.includes("persistentData")) destinations.push(["scripting/persistent-data.html", "Persistent data"]);
    if (first.code.includes("global.")) destinations.push(["scripting/global.html", "Global object"]);
    for (const [path, title] of destinations) if (path !== currentPage) links.append(pageLink(path, title));
    related.append(heading, links);
    article.append(related);
  }
}
renderPageDetails();
