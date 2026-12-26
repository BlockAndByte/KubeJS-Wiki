---
title: Set a recipe field
topic_id: core.server.set-a-recipe-field
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-a-recipe-field.example
section: Server scripts
related:
  - core.server.return-an-item-from-crafting
  - core.server.set-a-recipe-category
  - core.server.set-a-recipe-id
  - core.server.set-cooking-experience
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `recipe.set(key, value)` to edit a field defined by the recipe schema. For furnace recipes, `cookingtime` is measured in game ticks.

## Syntax

`recipe.set(name, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'cookingtime'` | Name used to identify the entry. |
| `value` | `100` | New contents of the selected recipe field. |

`event.forEachRecipe(filter, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:baked_potato' }` | Selects the recipes this call applies to. |
| `callback` | `recipe => { … }` | Runs once for each matching recipe. |

`.set(name, value)` changes one field. Cooking time uses ticks here.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// For each recipe using the values below.
	// Filter, recipe callback.
	event.forEachRecipe({ id: 'minecraft:baked_potato' }, recipe => {
		// Field name, new value.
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
