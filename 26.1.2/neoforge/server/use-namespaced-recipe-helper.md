---
title: Use a namespaced recipe helper
topic_id: core.server.use-namespaced-recipe-helper
kind: guide
folders:
  - server_scripts
examples:
  - core.server.use-namespaced-recipe-helper.example
section: Server scripts
related:
  - core.server.look-up-recipe-helper
  - core.server.for-each-recipe
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.recipes.minecraft.smelting` with the vanilla smooth stone recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:smooth_stone'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Recipes using the values below.
	// Output, input.
	event.recipes.minecraft.smelting(
		'minecraft:smooth_stone',
		'minecraft:stone'
	).xp(0.1).cookingTime(200).id(id)
})
```

## Recipe preview

{% include recipes.html ids="smooth_stone" %}

## What it does

Smelts one stone into one smooth stone.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cooking" %}
