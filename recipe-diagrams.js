const recipeRoot = new URL(".", document.currentScript.src);
const recipeMounts = document.querySelectorAll("[data-recipe]");

function recipeElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text) element.textContent = text;
  return element;
}

function recipeSlot(item) {
  const slot = recipeElement("div", "recipe-slot");
  if (!item) return slot;

  const image = recipeElement("img", "recipe-sprite");
  image.src = new URL("assets/items/" + item.sprite + ".png", recipeRoot);
  image.alt = item.name;
  slot.title = item.name;
  slot.append(image);
  if (item.count > 1) {
    slot.append(recipeElement("span", "recipe-count", "×" + item.count));
  }
  return slot;
}

function renderRecipe(mount, recipe) {
  const figure = recipeElement("figure", "recipe-figure");
  const caption = recipeElement("figcaption", "recipe-caption",
    recipe.station + " · " + recipe.name);
  const crafting = recipe.kind.startsWith("crafting_");
  const smithing = recipe.kind === "smithing_transform";
  const panel = recipeElement("div", "recipe-window");
  const inputs = recipeElement("div", "recipe-inputs" +
    (crafting ? " recipe-grid" : "") + (smithing ? " recipe-smithing" : ""));

  for (const item of recipe.slots) {
    const cell = recipeElement("div", "recipe-cell");
    cell.append(recipeSlot(item));
    if (item?.role) cell.append(recipeElement("span", "recipe-role", item.role));
    inputs.append(cell);
  }

  const arrow = recipeElement("span", "recipe-arrow", "→");
  arrow.setAttribute("aria-hidden", "true");
  const output = recipeElement("div", "recipe-cell recipe-output");
  output.append(recipeSlot(recipe.result), recipeElement("span", "recipe-role", "Result"));
  panel.append(inputs, arrow, output);
  if (recipe.ticks !== null) panel.dataset.cooking = "true";

  const details = [];
  if (recipe.kind === "crafting_shapeless") details.push("Ingredients can go in any order.");
  if (recipe.ticks !== null) details.push(recipe.ticks + " ticks · " + recipe.experience + " XP");
  const tags = new Map(recipe.slots.filter(item => item?.tag).map(item => [item.tag, item.name]));
  for (const [tag, name] of tags) details.push(name + " represents #" + tag + ".");

  figure.append(caption, panel);
  if (details.length) figure.append(recipeElement("p", "recipe-details", details.join(" ")));
  mount.replaceChildren(figure);
}

async function loadRecipeDiagrams() {
  try {
    const response = await fetch(new URL("recipe-diagrams.json", recipeRoot));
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

loadRecipeDiagrams();
