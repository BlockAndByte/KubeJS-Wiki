---
title: Add a furnace smelting recipe
topic_id: core.server.add-smelting-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-smelting-recipe.example
section: Server scripts
related:
  - core.server.add-blasting-recipe
  - core.server.add-campfire-recipe
  - core.server.add-custom-recipe
  - core.recipes.add-shaped
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.smelting` with the vanilla glass recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:glass'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the furnace smelting recipe configured below.
	// Output, input.
	event.smelting(
		'minecraft:glass',
		'#minecraft:smelts_to_glass'
	).xp(0.1).cookingTime(200).id(id)
})
```

## Recipe preview

{% include recipes.html ids="glass" %}

## What it does

Smelts an item in the vanilla glass ingredient tag into one glass in 200 ticks for 0.1 experience.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cooking" %}
