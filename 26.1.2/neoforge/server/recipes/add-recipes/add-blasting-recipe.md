---
title: Add a blasting recipe
topic_id: core.server.add-blasting-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-blasting-recipe.example
section: Server scripts
related:
  - core.server.add-campfire-recipe
  - core.server.add-smelting-recipe
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `event.blasting` with the vanilla raw iron recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

## Syntax

`event.blasting(output, input).xp(xp).cookingTime(ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:iron_ingot'` | The item or stack produced by the recipe. |
| `input` | `'minecraft:raw_iron'` | The ingredient to process. |
| `xp` | `0.7` | Experience awarded by the recipe. |
| `ticks` | `100` | Number of ticks needed to finish cooking. |
| `id` | `id` | Sets the recipe identifier. |

`.xp(0.7)` — Sets the recipe experience value.

`.cookingTime(ticks)` sets the processing time in game ticks. At normal speed, 20 ticks take one second.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:iron_ingot_from_blasting_raw_iron'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the blast furnace recipe configured below.
	// Output, input.
	event.blasting(
		'minecraft:iron_ingot',
		'minecraft:raw_iron'
	).xp(0.7).cookingTime(100).id(id)
})
```

## Recipe preview

{% include recipes.html ids="iron_ingot_from_blasting_raw_iron" %}

### Example with optional settings

Change the recipe ending from `.id(id)` to `.group('garden').category('misc').id(id)`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The recipe uses the miscellaneous category.

## What it does

Processes raw iron in a blast furnace for 100 ticks and produces one iron ingot.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Cooking settings | `.id(id)` | `.ingredient('minecraft:raw_iron').result('2x minecraft:iron_ingot').time(80).experience(0.5).id(id)` |

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="cooking" %}
