---
title: Add a smoking recipe
topic_id: core.server.add-smoking-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-smoking-recipe.example
section: Server scripts
related:
  - core.server.add-smithing-recipe
  - core.server.add-a-smithing-trim
  - core.server.add-stonecutting-recipe
  - core.server.use-an-item-tag-in-a-recipe
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `event.smoking` with the vanilla potato recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

## Syntax

`event.smoking(output, input).xp(xp).cookingTime(ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:baked_potato'` | The item or stack produced by the recipe. |
| `input` | `'minecraft:potato'` | The ingredient to process. |
| `xp` | `0.35` | Experience awarded by the recipe. |
| `ticks` | `100` | Number of ticks needed to finish cooking. |
| `id` | `id` | Sets the recipe identifier. |

`.xp(0.35)` — Sets the recipe experience value.

`.cookingTime(ticks)` sets the processing time in game ticks. At normal speed, 20 ticks take one second.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:baked_potato_from_smoking'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the smoker recipe configured below.
	// Output, input.
	event.smoking(
		'minecraft:baked_potato',
		'minecraft:potato'
	).xp(0.35).cookingTime(100).id(id)
})
```

## Recipe preview

{% include recipes.html ids="baked_potato_from_smoking" %}

### Example with optional settings

Change the recipe ending from `.id(id)` to `.group('garden').category('food').id(id)`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The recipe uses the food category.

## What it does

Smokes one potato into one baked potato in 100 ticks.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Cooking settings | `.id(id)` | `.category('food').time(80).experience(0.5).id(id)` |

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="cooking" %}
