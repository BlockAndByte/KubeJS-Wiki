---
title: Set cooking experience
topic_id: core.server.set-cooking-experience
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-cooking-experience.example
section: Server scripts
related:
  - core.server.set-a-recipe-field
  - core.server.set-a-recipe-id
  - core.server.set-cooking-time
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `.xp(0.7)` to set the vanilla raw iron furnace recipe’s experience value. The script removes the existing entry and registers it again under the same vanilla recipe ID.

`.experience(0.7)` and `.xp(0.7)` set the same field.

## Syntax

`event.smelting(output, input).xp(xp).cookingTime(ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:iron_ingot'` | The item or stack produced by the recipe. |
| `input` | `'minecraft:raw_iron'` | The ingredient to process. |
| `xp` | `0.7` | Experience awarded by the recipe. |
| `ticks` | `200` | Number of ticks needed to finish cooking. |
| `id` | `id` | Sets the recipe identifier. |

`.xp(0.7)` — Sets the recipe experience value.

`.cookingTime(ticks)` sets the processing time in game ticks. At normal speed, 20 ticks take one second.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:iron_ingot_from_smelting_raw_iron'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the furnace smelting recipe configured below.
	// Output, input.
	event.smelting(
		'minecraft:iron_ingot',
		'minecraft:raw_iron'
	).xp(0.7).cookingTime(200).id(id)
})
```

## Recipe preview

{% include recipes.html ids="iron_ingot_from_smelting_raw_iron" %}

### Example with optional settings

Change the recipe ending from `.id(id)` to `.group('garden').category('misc').id(id)`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The recipe uses the miscellaneous category.

## What it does

Smelts raw iron into an iron ingot and sets its experience value to 0.7.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="cooking" %}
