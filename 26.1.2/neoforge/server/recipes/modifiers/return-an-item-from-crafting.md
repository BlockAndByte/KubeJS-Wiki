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

**Folder** [`kubejs/server_scripts/`](../../index.md)

Call `.replaceIngredient(slotFilter, replacement)` on a crafting recipe to leave a replacement stack in each matching input slot after crafting. The slot filter below matches milk buckets.

## Syntax

`event.shaped(output, pattern, key).replaceIngredient(ingredient, remainder).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:cake'` | The item or stack produced by the recipe. |
| `pattern` | `['MMM', 'SES', 'WWW']` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ M: 'minecraft:milk_bucket', S: 'minecraft:sugar', E: '#minecraft:eggs', W: 'minecraft:wheat' }` | Maps each letter in the pattern to an ingredient. |
| `ingredient` | `'minecraft:milk_bucket'` | Ingredient to match. |
| `remainder` | `'minecraft:bucket'` | Item left in the crafting slot in place of the ingredient. |
| `id` | `id` | Sets the recipe identifier. |

`.replaceIngredient(ingredient, remainder)` leaves the second item in each matching slot.

## Example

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

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Cake group and notifications | `.id(id)` | `.group('cakes').noNotification().id(id)` |

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="shaped" %}
