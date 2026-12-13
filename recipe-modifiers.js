// The recipe schema determines which methods are available, including for event.custom().
(() => {
  const section = document.querySelector("[data-modifiers]");
  if (!section) return;
  const type = section.dataset.modifiers;
  const crafting = type === "shaped" || type === "shapeless";
  const groups = new Map();
  function add(label, methods, description, page) {
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push({ methods, description, page });
  }
  const grouped = crafting || type === "cooking" || type === "component";
  const identity = grouped ? "Recipe ID and group" : "Recipe ID";
  add(identity, ".id(id)", "Assign the recipe ID. Remove the old recipe first when reusing its ID.", "set-a-recipe-id");
  if (grouped) {
    add(identity, ".group(name)", "Give related recipes the same recipe book group.", "group-recipes");
  }
  const book = "Recipe book";
  if (type === "shaped") {
    add("Pattern", ".noMirror()|.kjsMirror(false)", "Require the written orientation of an asymmetric pattern.", "disable-recipe-mirroring");
    add("Pattern", ".noShrink()|.kjsShrink(false)", "Both still trimmed a blank outer column in this version.", "disable-recipe-mirroring#issues");
    add(book, ".noNotification()|.showNotification(false)", "Suppress the recipe unlock notification.", "hide-recipe-notifications");
  }
  if (crafting) {
    add(book, ".buildingCategory()|.equipmentCategory()|.redstoneCategory()", "Choose Building, Equipment or Redstone. Use just one category.", "set-a-recipe-category");
    add(book, ".category(name)", "Set the crafting category by name, for example 'equipment'.", "set-a-recipe-category");
    const actions = "Crafting result and remaining items";
    add(actions, ".consumeIngredient(filter)", "Use up a matching ingredient, including its container.", "consume-a-crafting-ingredient");
    add(actions, ".customIngredientAction(filter, id)", "Call a named handler to choose the remainder.", "customize-a-crafting-remainder");
    add(actions, ".damageIngredient(filter, amount)", "Return a tool with durability used. Omitting the amount costs one point.", "damage-a-crafting-ingredient");
    add(actions, ".ingredientAction(filter, action)", "Supply an ingredient action object from Java.", "keep-a-crafting-ingredient#java-action");
    add(actions, ".keepIngredient(filter)", "Return the matching ingredient unchanged.", "keep-a-crafting-ingredient");
    add(actions, ".modifyResult(id)", "Call a named handler to choose the crafted output.", "modify-a-crafting-result");
    add(actions, ".replaceIngredient(filter, stack)", "Leave a different stack in the matching slot.", "return-an-item-from-crafting");
  }
  if (type === "cooking") {
    add("Cooking", ".cookingTime(ticks)|.time(ticks)", "Set the duration in game ticks. At normal speed, 20 ticks take one second.", "set-cooking-time");
    add("Cooking", ".xp(amount)|.experience(amount)", "Set the recipe’s experience value.", "set-cooking-experience");
    add(book, ".category(name)", "Set the recipe category to 'food', 'blocks' or 'misc'.", "set-a-recipe-category#cooking");
  }
  const fields = "Recipe fields";
  if (type === "trim") {
    add(fields, ".template(item)|.base(item)|.addition(item)", "Select the trim template, armor and trim material.", "change-recipe-ingredients#trim");
    add(fields, ".set(key, value)", "Set a trim ingredient by its schema key, such as 'base' or 'addition'.", "add-a-smithing-trim#merge-first");
    add(fields, ".merge(fields)", "Merge trim fields before calling .set() to preserve both changes.", "add-a-smithing-trim#merge-first");
  }
  if (type === "component" || type === "special") {
    add(fields, ".merge(fields)", "Supply the JSON fields used by this recipe type. The example above shows the vanilla values.", "merge-recipe-json#specialized");
  }
  if (type === "component") {
    add(book, ".merge({ category: 'equipment' })", "Set the recipe book category in the JSON.", "merge-recipe-json#specialized");
  }
  const setters = {
    shaped: [".pattern(rows)|.key(symbols)", "Replace the rows or the ingredients assigned to their symbols."],
    shapeless: [".ingredients(list)", "Replace the list of ingredients."],
    cooking: [".ingredient(input)", "Replace the item or tag to cook."],
    cutting: [".ingredient(input)", "Replace the item or tag to cut."],
    smithing: [".template(item)|.base(item)|.addition(item)", "Change the template, the item being upgraded or the upgrade material."]
  };
  if (setters[type]) {
    add(fields, ...setters[type], "change-recipe-ingredients#" + type);
    add(fields, ".result(stack)", "Replace the output stack.", "change-recipe-ingredients#" + type);
    add(fields, ".set(key, value)", "Set one field supported by the recipe schema.", "set-a-recipe-field");
    add(fields, ".merge(fields)", "Merge top-level recipe JSON fields.", "merge-recipe-json");
  }
  for (const [heading, rows] of groups) {
    const title = document.createElement("h3");
    title.textContent = heading;
    const list = document.createElement("dl");
    for (const { methods, description, page } of rows) {
      const term = document.createElement("dt");
      const [slug, anchor] = page.split("#");
      const link = document.createElement("a");
      const samePage = location.pathname.endsWith("/" + slug + ".html");
      link.href = samePage ? "#" + (anchor || "content") : slug + ".html" + (anchor ? "#" + anchor : "");
      for (const method of methods.split("|")) {
        const code = document.createElement("code");
        code.textContent = method;
        link.append(code);
      }
      term.append(link);
      const explanation = document.createElement("dd");
      explanation.textContent = description;
      list.append(term, explanation);
    }
    section.append(title, list);
  }
})();
