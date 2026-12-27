---
title: Consume a crafting ingredient
topic_id: core.server.consume-a-crafting-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.server.consume-a-crafting-ingredient.example
section: Server scripts
related:
  - core.server.change-recipe-ingredients
  - core.server.customize-a-crafting-remainder
  - core.server.damage-a-crafting-ingredient
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Call `.consumeIngredient(slotFilter)` on a crafting recipe to use up the matching ingredient and suppress its normal remainder.

## Syntax

`event.shaped(output, pattern, key).consumeIngredient(ingredient).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:cake'` | The item or stack produced by the recipe. |
| `pattern` | `['MMM', 'SES', 'WWW']` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ M: 'minecraft:milk_bucket', S: 'minecraft:sugar', E: '#minecraft:eggs', W: 'minecraft:wheat' }` | Maps each letter in the pattern to an ingredient. |
| `ingredient` | `'minecraft:milk_bucket'` | Ingredient removed when the recipe is crafted. |
| `id` | `id` | Sets the recipe identifier. |

`.consumeIngredient(ingredient)` consumes the matching ingredient without leaving its usual container.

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
	).consumeIngredient('minecraft:milk_bucket').id(id)
})
```

### Recipe preview

{% include recipes.html ids="cake_bucket_remainder" %}

## What it does

Crafts one cake and consumes all three milk buckets. No empty buckets remain.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Cake group, orientation and notifications | `.id(id)` | `.group('cakes').noNotification().noMirror().id(id)` |

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="shaped" %}
