---
layout: wiki
title: "Consume a crafting ingredient"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Call `.consumeIngredient(slotFilter)` on a crafting recipe to use up the matching ingredient and suppress its normal remainder.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:cake'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shaped recipe using the output, pattern and ingredient mapping below.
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

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shaped" %}
