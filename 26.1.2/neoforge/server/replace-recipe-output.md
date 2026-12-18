---
title: Replace a recipe output
topic_id: core.server.replace-recipe-output
kind: guide
folders:
  - server_scripts
examples:
  - core.server.replace-recipe-output.example
section: Server scripts
related:
  - core.server.remove-a-recipe-after-load
  - core.server.replace-recipe-input
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.replaceOutput(filter, oldOutput, newOutput)` to change the result of an existing recipe.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Replace the matching recipe output.
	// Filter, original, replacement.
	event.replaceOutput(
		{ id: 'minecraft:wooden_pickaxe' },
		'minecraft:wooden_pickaxe',
		'minecraft:diamond_hoe'
	)
})
```

## Recipe preview

{% include recipes.html ids="wooden_pickaxe_diamond_hoe" %}

## What it does

Keeps the vanilla wooden pickaxe recipe ID and ingredients, and changes the result to one diamond hoe.
