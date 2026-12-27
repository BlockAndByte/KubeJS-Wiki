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

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `event.replaceOutput(filter, oldOutput, newOutput)` to change the result of an existing recipe.

## Syntax

`event.replaceOutput(filter, original, replacement)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:wooden_pickaxe' }` | Selects the recipes this call applies to. |
| `original` | `'minecraft:wooden_pickaxe'` | The value to match in the selected recipes. |
| `replacement` | `'minecraft:diamond_hoe'` | The new value to use in its place. |

## Example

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

## Related tasks

- [Edit ingredients and results together](../modifiers/change-recipe-ingredients.md)
