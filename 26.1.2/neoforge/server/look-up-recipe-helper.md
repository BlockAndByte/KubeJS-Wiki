---
title: Look up a recipe helper
topic_id: core.server.look-up-recipe-helper
kind: guide
folders:
  - server_scripts
examples:
  - core.server.look-up-recipe-helper.example
section: Server scripts
related:
  - core.server.find-recipe-ids
  - core.server.find-recipes
  - core.server.for-each-recipe
  - core.server.use-namespaced-recipe-helper
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.getRecipeFunction` to look up the helper used for the vanilla stone recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:stone'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Store the recipe function result in smelt.
	const smelt = event.getRecipeFunction('minecraft:smelting')
	// Output, input.
	smelt('minecraft:stone', 'minecraft:cobblestone').xp(0.1).cookingTime(200).id(id)
})
```

## Recipe preview

{% include recipes.html ids="stone" %}

## What it does

Smelts one cobblestone into one stone.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cooking" %}
