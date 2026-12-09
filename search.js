const search = document.querySelector("#search");
const results = document.querySelector("#results");
const pages = [...document.querySelectorAll("[data-doc]")].map((section) => ({
  id: section.id,
  title: section.querySelector("h2").textContent.trim(),
  text: section.textContent.toLowerCase(),
}));

function renderResults() {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  results.replaceChildren();
  results.hidden = terms.length === 0;
  if (results.hidden) return;

  const matches = pages.filter(({ text }) => terms.every((term) => text.includes(term)));
  if (matches.length === 0) {
    results.textContent = "No matching entries.";
    return;
  }

  for (const { id, title } of matches) {
    const link = document.createElement("a");
    link.href = `#${id}`;
    link.textContent = title;
    results.append(link);
  }
}

search.addEventListener("input", renderResults);
document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  results.querySelector("a")?.focus();
});
