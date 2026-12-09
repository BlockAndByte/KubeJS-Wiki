const root = new URL(".", document.currentScript.src);
const search = document.querySelector("#search");
const results = document.querySelector("#results");
const sidebar = document.querySelector("#sidebar");
const folders = [
  ["startup", "Startup scripts"],
  ["server", "Server scripts"],
  ["client", "Client scripts"],
  ["verification", "Verification tools"],
];
const recipeGroups = [
  ["Add recipes", new Set([
    "add-shaped-recipe", "add-shapeless-recipe", "add-smelting-recipe", "add-blasting-recipe",
    "add-smoking-recipe", "add-campfire-recipe", "add-stonecutting-recipe", "add-smithing-recipe",
    "add-custom-recipe",
  ])],
  ["Change recipes", new Set([
    "remove-recipe", "replace-recipe-input", "replace-recipe-output", "set-cooking-experience",
    "set-cooking-time",
  ])],
  ["Find recipes and helpers", new Set([
    "contains-recipe", "count-recipes", "find-recipe-ids", "find-recipes", "for-each-recipe",
    "look-up-recipe-helper", "use-namespaced-recipe-helper",
  ])],
  ["Edit item tags", new Set(["add-item-tag-entries", "remove-item-tag-entry"])],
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
  summary.textContent = title;

  const children = document.createElement("div");
  children.className = "nav-children";
  details.append(summary, children);
  return { details, children };
}

function renderSidebar() {
  const openStates = new Map([...sidebar.querySelectorAll("details")].map((menu) => [
    menu.dataset.menu, menu.open,
  ]));
  sidebar.replaceChildren();

  for (const [folder, title] of folders) {
    const active = currentPage.startsWith(folder + "/");
    const expanded = active || (currentPage === "index.html" && folder === "server");
    const menu = disclosure(folder, title, expanded, openStates);
    if (active) menu.details.classList.add("current-folder");
    menu.children.append(pageLink(folder + "/index.html", "Overview"));

    const entries = pages.filter((page) => page.folder === folder && !page.path.endsWith("/index.html"));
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

renderSidebar();
search.addEventListener("input", renderResults);
document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  results.querySelector("a")?.focus();
});
fetch(new URL("search-index.json?v=8", root))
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
