---
title: Add a shapeless recipe
topic_id: core.recipes.add-shapeless
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-shapeless.example
section: Server scripts
related:
  - core.server.add-custom-recipe
  - core.recipes.add-shaped
  - core.server.add-smithing-recipe
  - core.server.add-a-smithing-trim
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `event.shapeless` to recreate two vanilla recipes. Birch planks use one ingredient slot. Mushroom stew uses three separate slots, which can be arranged in any order. Each script preserves the original recipe ID.

## Syntax

`event.shapeless(output, ingredients).group(group).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'4x minecraft:birch_planks'` | Item or stack produced by the recipe. |
| `ingredients` | `['#minecraft:birch_logs']` | Ingredients consumed by the recipe. |
| `group` | `'planks'` | Recipe book group for related recipes. |
| `id` | `id` | Sets the recipe identifier. |

`event.shapeless(output, ingredients).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:mushroom_stew'` | Item or stack produced by the recipe. |
| `ingredients` | `[ 'minecraft:brown_mushroom', 'minecraft:red_mushroom', 'minecraft:bowl' ]` | Ingredients consumed by the recipe. |
| `id` | `id` | Sets the recipe identifier. |

Use `.group('planks')` to group the planks in the recipe book. Both examples use `.id(id)` to restore the original recipe ID.

## Birch planks

Change the recipe ending from `.id(id)` to `.category('misc').id(id)`. The recipe uses the miscellaneous category.

### Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:birch_planks'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Craft four birch planks from one log in the birch logs tag.
	event.shapeless('4x minecraft:birch_planks', ['#minecraft:birch_logs']).group('planks').id(id)
})
```

### Recipe preview

{% include recipes.html ids="birch_planks" %}

### What it does

Crafts four birch planks from any item in the birch logs tag.

## Mushroom stew

Replace `.id(id)` with `.ingredients(['minecraft:red_mushroom', 'minecraft:bowl']).result('minecraft:mushroom_stew').keepIngredient('minecraft:bowl').id(id)` to use one red mushroom and a bowl, then return the bowl.

Change the recipe ending from `.id(id)` to `.group('garden').category('misc').id(id)`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The recipe uses the miscellaneous category.

### Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:mushroom_stew'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Craft one stew using both mushrooms and the bowl in any order.
	event.shapeless(
		'minecraft:mushroom_stew',
		[
			'minecraft:brown_mushroom',
			'minecraft:red_mushroom',
			'minecraft:bowl'
		]
	).id(id)
})
```

### Recipe preview

{% include recipes.html ids="mushroom_stew" %}

### What it does

Crafts one mushroom stew from one brown mushroom, one red mushroom, and one bowl.

## Repeated ingredients

You can specify a repeated ingredient with a count, such as `'2x minecraft:red_dye'`. The recipe requires two occupied slots for that dye. A stack of two dye in a single slot does not satisfy both slots.

## Modifiers

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="shapeless" %}
