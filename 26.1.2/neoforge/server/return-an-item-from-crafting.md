---
title: Return an item from crafting
topic_id: core.server.return-an-item-from-crafting
kind: guide
folders:
  - server_scripts
examples:
  - core.server.return-an-item-from-crafting.example
section: Server scripts
related:
  - core.server.modify-a-crafting-result
  - core.server.recipe-modifier-guide
  - core.server.set-a-recipe-category
  - core.server.set-a-recipe-field
---

**Folder** [`kubejs/server_scripts/`](index.md)

Call `.replaceIngredient(slotFilter, replacement)` on a crafting recipe to leave a replacement stack in each matching input slot after crafting. The slot filter below matches milk buckets.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:cake'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shaped recipe using the output, pattern and ingredient mapping below.
	// Result, crafting grid rows, ingredient for each letter.
	event.shaped(
		'minecraft:cake',
		[
			'MMM', // Milk bucket | Milk bucket | Milk bucket
			'SES', // Sugar | Eggs | Sugar
			'WWW' // Wheat | Wheat | Wheat
		],
		{
			M: 'minecraft:milk_bucket',
			S: 'minecraft:sugar',
			E: '#minecraft:eggs',
			W: 'minecraft:wheat'
		}
	// Filter, item.
	).replaceIngredient('minecraft:milk_bucket', 'minecraft:bucket').id(id)
})
```

## Recipe preview

{% include recipes.html ids="cake_bucket_remainder" %}

## What it does

Crafts one cake and returns three empty buckets, one for each milk bucket. This example explicitly recreates the vanilla bucket return.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shaped" %}
