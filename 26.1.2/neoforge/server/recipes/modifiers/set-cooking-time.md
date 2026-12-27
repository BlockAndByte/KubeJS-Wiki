---
title: Set cooking time
topic_id: core.server.set-cooking-time
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-cooking-time.example
section: Server scripts
related:
  - core.server.set-a-recipe-id
  - core.server.set-cooking-experience
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `.cookingTime(200)` to set the vanilla raw gold furnace recipe’s duration. The script removes the existing entry and registers it again under the same vanilla recipe ID.

`.time(200)` is the shorter form of `.cookingTime(200)`.

## Syntax

`event.smelting(output, input).xp(xp).cookingTime(ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:gold_ingot'` | The item or stack produced by the recipe. |
| `input` | `'minecraft:raw_gold'` | The ingredient to process. |
| `xp` | `1.0` | Experience awarded by the recipe. |
| `ticks` | `200` | Number of ticks needed to finish cooking. |
| `id` | `id` | Sets the recipe identifier. |

`.xp(1.0)` — Sets the recipe experience value.

`.cookingTime(ticks)` sets the processing time in game ticks. At normal speed, 20 ticks take one second.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:gold_ingot_from_smelting_raw_gold'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the furnace smelting recipe configured below.
	// Output, input.
	event.smelting(
		'minecraft:gold_ingot',
		'minecraft:raw_gold'
	).xp(1.0).cookingTime(200).id(id)
})
```

## Recipe preview

{% include recipes.html ids="gold_ingot_from_smelting_raw_gold" %}

### Example with optional settings

Change the recipe ending from `.id(id)` to `.group('garden').category('misc').id(id)`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The recipe uses the miscellaneous category.

## What it does

Smelts raw gold into a gold ingot in 200 ticks.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="cooking" %}
