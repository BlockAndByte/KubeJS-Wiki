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

function renderSidebar() {
  sidebar.replaceChildren();
  for (const [folder, title] of folders) {
    const heading = document.createElement("h2");
    heading.append(pageLink(folder + "/index.html", title));
    sidebar.append(heading);
    if (!currentPage.startsWith(folder + "/")) continue;
    for (const page of pages.filter((entry) => entry.folder === folder && !entry.path.endsWith("/index.html"))) {
      sidebar.append(pageLink(page.path, page.title));
    }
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
fetch(new URL("search-index.json?v=7", root))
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
