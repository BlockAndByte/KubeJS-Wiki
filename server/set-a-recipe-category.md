---
layout: wiki
title: "Set a recipe category"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Shaped and shapeless recipes accept `.buildingCategory()`, `.equipmentCategory()` and `.redstoneCategory()`. Pick one. The named setter `.category('equipment')` also selects Equipment.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:diamond_hoe'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shaped recipe using the output, pattern and ingredient mapping below.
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
