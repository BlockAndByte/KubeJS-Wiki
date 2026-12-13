const recipeRoot = new URL(".", document.currentScript.src);
const recipeMounts = [];
for (const heading of document.querySelectorAll("article [data-recipes]")) {
  const figures = document.createElement("div");
  figures.className = "recipe-visuals";
  heading.after(figures);
  for (const key of heading.dataset.recipes.split(/\s+/)) {
    const mount = document.createElement("div");
    mount.dataset.recipe = key;
    figures.append(mount);
    recipeMounts.push(mount);
  }
}

function recipeElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text) element.textContent = text;
  return element;
}

function recipeSlot(item) {
  const slot = recipeElement("div", "recipe-slot");
  if (!item) {
    slot.setAttribute("aria-hidden", "true");
    return slot;
  }

  const image = recipeElement("img", "recipe-sprite");
  image.src = new URL("assets/items/" + item.sprite + ".png?v=2", recipeRoot);
  image.alt = item.name;
  slot.title = item.role ? item.role + ": " + item.name : item.name;
  slot.append(image);
  if (item.count > 1) {
    slot.append(recipeElement("span", "recipe-count", String(item.count)));
  }
  return slot;
}

function renderRecipe(mount, recipe) {
  const figure = recipeElement("figure", "recipe-figure");
  const caption = recipeElement("figcaption", "recipe-caption",
    recipe.station + " · " + recipe.name);
  const crafting = recipe.kind.startsWith("crafting_");
  const textures = {
    smelting: "furnace",
    blasting: "blast_furnace",
    smoking: "smoker",
    smithing_transform: "smithing",
    stonecutting: "stonecutter",
  };
  const layout = crafting ? "crafting_table" : textures[recipe.kind] ?? "campfire";
  const panel = recipeElement("div", "recipe-window");
  panel.dataset.layout = layout;
  const inputs = recipeElement("div", "recipe-inputs");
  inputs.append(...recipe.slots.map(recipeSlot));

  const output = recipeSlot({ ...recipe.result, role: "Result" });
  output.classList.add("recipe-output");
  panel.append(inputs, output);

  if (layout === "stonecutter") {
    const choices = recipeElement("div", "recipe-choices");
    const selected = recipeSlot({ ...recipe.result, count: 1 });
    choices.setAttribute("aria-hidden", "true");
    choices.append(selected);
    panel.append(choices);
  }

  const details = [];
  if (recipe.kind === "crafting_shapeless") details.push("Ingredients can go in any order.");
  if (layout === "campfire") details.push("Place the ingredient directly on the campfire.");
  if (layout === "smithing") {
    details.push(recipe.slots.map(item => item.role + " — " + item.name).join(" · "));
  }
  if (recipe.ticks !== null) details.push(recipe.ticks + " ticks · " + recipe.experience + " XP");
  const tags = new Map(recipe.slots.filter(item => item?.tag).map(item => [item.tag, item.name]));
  for (const [tag, name] of tags) details.push(name + " represents #" + tag + ".");

  figure.append(caption, panel);
  if (details.length) figure.append(recipeElement("p", "recipe-details", details.join(" ")));
  mount.replaceChildren(figure);
}

async function loadRecipeDiagrams() {
  try {
    const response = await fetch(new URL("recipe-diagrams.json" + new URL(document.currentScript.src).search, recipeRoot));
    if (!response.ok) throw new Error("Recipe data unavailable");
    const recipes = await response.json();
    for (const mount of recipeMounts) renderRecipe(mount, recipes[mount.dataset.recipe]);
  } catch (error) {
    console.error(error);
    for (const mount of recipeMounts) {
      if (!mount.firstChild) mount.textContent = "Recipe preview unavailable.";
    }
  }
}

if (recipeMounts.length) loadRecipeDiagrams();
