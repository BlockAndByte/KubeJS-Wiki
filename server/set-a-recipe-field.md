---
layout: wiki
title: "Set a recipe field"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use `recipe.set(key, value)` to edit a field defined by the recipe schema. For furnace recipes, `cookingtime` is measured in game ticks.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// For each recipe using the values below.
	event.forEachRecipe({ id: 'minecraft:baked_potato' }, recipe => {
		recipe.set('cookingtime', 100)
	})
})
```

## Recipe preview

{% include recipes.html ids="set-a-recipe-field" %}

## What it does

The vanilla furnace recipe still turns a potato into one baked potato and awards 0.35 experience. Its cooking time changes to 100 ticks.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

These methods apply to the furnace recipe in this example. Use them on the recipe inside the callback.

{% include modifiers.md type="cooking" %}
