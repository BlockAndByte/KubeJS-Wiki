---
title: Set a recipe category
topic_id: core.server.set-a-recipe-category
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-a-recipe-category.example
section: Server scripts
related:
  - core.server.recipe-modifier-guide
  - core.server.return-an-item-from-crafting
  - core.server.set-a-recipe-field
  - core.server.set-a-recipe-id
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Shaped and shapeless recipes accept `.buildingCategory()`, `.equipmentCategory()` and `.redstoneCategory()`. Pick one. The named setter `.category('equipment')` also selects Equipment.

## Syntax

`event.shaped(output, pattern, key).equipmentCategory().id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_hoe'` | The item or stack produced by the recipe. |
| `pattern` | `['DD', ' S', ' S']` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ D: '#minecraft:diamond_tool_materials', S: 'minecraft:stick' }` | Maps each letter in the pattern to an ingredient. |
| `id` | `id` | Sets the recipe identifier. |

`event.smelting(output, input).category(category).xp(xp).cookingTime(ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:baked_potato'` | The item or stack produced by the recipe. |
| `input` | `'minecraft:potato'` | The ingredient to process. |
| `category` | `'food'` | Category assigned to the entry. |
| `xp` | `0.35` | Experience awarded by the recipe. |
| `ticks` | `200` | Number of ticks needed to finish cooking. |
| `id` | `id` | Sets the recipe identifier. |

`.equipmentCategory()` selects the crafting equipment category. Use `.category('food')` for the cooking example.

`.cookingTime(ticks)` sets the processing time in game ticks. At normal speed, 20 ticks take one second.

## Examples

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:diamond_hoe'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shaped recipe using the output, pattern and ingredient mapping below.
	// Result, crafting grid rows, ingredient for each letter.
	event.shaped(
		'minecraft:diamond_hoe',
		[
			'DD', // Diamond tool materials | Diamond tool materials
			' S', // Empty | Stick
			' S' // Empty | Stick
		],
		{
			D: '#minecraft:diamond_tool_materials',
			S: 'minecraft:stick'
		}
	).equipmentCategory().id(id)
})
```

### Recipe preview

{% include recipes.html ids="fixed_hoe" %}

### Example with optional settings

Change the recipe ending from `.id(id)` to `.group('garden').id(id)`. The group name is `garden`. Recipes can share a group while keeping distinct IDs.

## What it does

Assigns the diamond hoe to Equipment in the crafting recipe book.

## Cooking
{: #cooking}

Cooking uses a separate category list. This furnace example selects Food.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:baked_potato'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the furnace smelting recipe configured below.
	// Output, input.
	event.smelting(
		'minecraft:baked_potato',
		'minecraft:potato'
	).category('food').xp(0.35).cookingTime(200).id(id)
})
```

### Recipe preview

{% include recipes.html ids="potato_furnace" %}

The furnace recipe cooks one potato in 200 ticks and sets its category to Food.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
