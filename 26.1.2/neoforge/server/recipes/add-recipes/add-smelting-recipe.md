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

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `event.smelting` with the vanilla glass recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

## Syntax

`event.smelting(output, input).xp(xp).cookingTime(ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:glass'` | The item or stack produced by the recipe. |
| `input` | `'#minecraft:smelts_to_glass'` | The ingredient to process. |
| `xp` | `0.1` | Experience awarded by the recipe. |
| `ticks` | `200` | Number of ticks needed to finish cooking. |
| `id` | `id` | Sets the recipe identifier. |

`.xp(0.1)` — Sets the recipe experience value.

`.cookingTime(ticks)` sets the processing time in game ticks. At normal speed, 20 ticks take one second.

## Example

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

### Example with optional settings

Change the recipe ending from `.id(id)` to `.group('garden').category('misc').id(id)`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The recipe uses the miscellaneous category.

## What it does

Smelts an item in the vanilla glass ingredient tag into one glass in 200 ticks for 0.1 experience.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Cooking settings | `.id(id)` | `.merge({ cookingtime: 80, experience: 0.5 }).set('cookingtime', 120).id(id)` |
| Cooking settings | `.id(id)` | `.ingredient('minecraft:sand').time(120).experience(0.25).id(id)` |

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="cooking" %}
