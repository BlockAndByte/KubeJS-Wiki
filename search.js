const root = new URL(".", document.currentScript.src);

// Older cached pages and new examples may only have a plain <pre><code>.
// Keep explicit languages (Java, HTTP, PowerShell) and default scripts to JS.
function prepareCodeBlocks() {
  const blocks = document.querySelectorAll("pre > code");
  if (!blocks.length) return;
  for (const block of blocks) {
    if (!block.closest('[class*="language-"]')) block.classList.add("language-javascript");
  }
  if (document.querySelector('script[src*="assets/prism/prism.min.js"]')) return;

  const style = document.querySelector('link[rel="stylesheet"][href*="styles.css"]');
  if (style && Number(new URL(style.href).searchParams.get("v")) < 12) {
    style.href = new URL("styles.css?v=12", root);
  }
  const highlighter = document.createElement("script");
  highlighter.src = new URL("assets/prism/prism.min.js", root);
  document.head.append(highlighter);
}
prepareCodeBlocks();

const search = document.querySelector("#search");
const results = document.querySelector("#results");
const sidebar = document.querySelector("#sidebar");
const folders = [
  ["startup", "Startup scripts"],
  ["server", "Server scripts"],
  ["client", "Client scripts"],
  ["verification", "Verification tools"],
  ["addons", "Addons"],
];
// Keep Modifiers directly below Specialized recipes. Pages within each group sort by title.
const recipeGroups = [
  ["Add recipes", new Set([
    "add-shaped-recipe", "add-shapeless-recipe", "add-smelting-recipe", "add-blasting-recipe",
    "add-smoking-recipe", "add-campfire-recipe", "add-stonecutting-recipe", "add-smithing-recipe",
    "add-a-smithing-trim", "add-custom-recipe", "use-an-item-tag-in-a-recipe",
  ])],
  ["Change recipes", new Set([
    "remove-recipe", "replace-recipe-input", "replace-recipe-output",
  ])],
  ["Edit item tags", new Set(["add-item-tag-entries", "remove-item-tag-entry"])],
  ["Filter recipes", new Set(["filter-recipes-by-type", "filter-recipes-by-input", "filter-recipes-by-output",
    "filter-recipe-ids-by-pattern", "match-any-recipe-filter", "exclude-recipe-matches"])],
  ["Find recipes and helpers", new Set([
    "contains-recipe", "count-recipes", "find-recipe-ids", "find-recipes", "for-each-recipe",
    "look-up-recipe-helper", "use-namespaced-recipe-helper",
  ])],
  ["Specialized recipes", new Set([
    "recipe-black-banner-duplicate",
    "recipe-black-bundle",
    "recipe-book-cloning",
    "recipe-decorated-pot",
    "recipe-firework-rocket",
    "recipe-firework-star",
    "recipe-firework-star-fade",
    "recipe-leather-boots-dyed",
    "recipe-map-extending",
    "recipe-repair-item",
    "recipe-shield-decoration",
    "recipe-tipped-arrow",
  ])],
  ["Modifiers", new Set([
    "recipe-modifier-guide", "disable-recipe-mirroring", "hide-recipe-notifications",
    "set-a-recipe-id", "group-recipes", "set-a-recipe-category", "change-recipe-ingredients",
    "set-cooking-experience",
    "set-cooking-time", "return-an-item-from-crafting", "keep-a-crafting-ingredient",
    "consume-a-crafting-ingredient", "damage-a-crafting-ingredient",
    "modify-a-crafting-result", "customize-a-crafting-remainder", "set-a-recipe-field", "merge-recipe-json",
  ])],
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
  summary.append(title);

  const children = document.createElement("div");
  children.className = "nav-children";
  details.append(summary, children);
  return { details, children };
}

const alphabetical = new Intl.Collator("en", { sensitivity: "base", numeric: true });

function renderSidebar() {
  const openStates = new Map([...sidebar.querySelectorAll("details")].map((menu) => [
    menu.dataset.menu, menu.open,
  ]));
  sidebar.replaceChildren();

  for (const [folder, title] of folders) {
    const active = currentPage.startsWith(folder + "/");
    const expanded = active || (currentPage === "index.html" && folder === "server");
    const sectionLink = pageLink(folder + "/index.html", title);
    const menu = disclosure(folder, sectionLink, expanded, openStates);
    if (active) menu.details.classList.add("current-folder");

    const entries = pages.filter((page) => page.folder === folder && !page.path.endsWith("/index.html"))
      .sort((a, b) => alphabetical.compare(a.title, b.title));
    const grouped = new Set();
    if (folder === "server") {
      for (const [label, slugs] of recipeGroups) {
        const members = entries.filter(({ path }) => slugs.has(path.split("/").at(-1).replace(/\.html$/, "")));
        if (!members.length) continue;
        const group = disclosure(label, label, members.some(({ path }) => path === currentPage), openStates);
        for (const page of members) {
          group.children.append(pageLink(page.path, page.title));
          grouped.add(page.path);
        }
        menu.children.append(group.details);
      }
    }

    for (const { path, title: pageTitle } of entries) {
      if (!grouped.has(path)) menu.children.append(pageLink(path, pageTitle));
    }
    sidebar.append(menu.details);
  }
}

function renderResults() {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  results.replaceChildren();
  results.hidden = terms.length === 0;
  if (results.hidden) return;
  if (!pages.length) {
    results.textContent = searchUnavailable ? "Search is unavailable." : "Loading search…";
    return;
  }
  const matches = pages.filter(({ title, text }) => {
    const contents = (title + " " + text).toLowerCase();
    return terms.every((term) => contents.includes(term));
  });
  if (!matches.length) results.textContent = "No matching pages.";
  for (const { path, title } of matches) results.append(pageLink(path, title));
}

function renderPageDetails() {
  const panel = document.querySelector("#page-details");
  if (!panel) return;

  const heading = document.createElement("h2");
  heading.textContent = "On this page";
  panel.append(heading);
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
  source.href = new URL(currentPage, "https://github.com/BlockAndByte/KubeJS-Wiki/blob/main/");
  source.textContent = "View on GitHub";
  panel.append(source);
  panel.hidden = false;
}

renderPageDetails();
renderSidebar();
search.addEventListener("input", renderResults);
document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  results.querySelector("a")?.focus();
});
fetch(new URL("search-index.json?v=19", root))
  .then((response) => {
    if (!response.ok) throw new Error("Search index unavailable");
    return response.json();
  })
  .then((entries) => {
    pages = entries;
    renderSidebar();
    renderResults();
  })
  .catch(() => {
    searchUnavailable = true;
    renderResults();
  });
