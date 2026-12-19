---
title: "Load a recipe from JSON"
topic_id: core.recipes.custom-json
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.custom-json.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/custom-json.js`

```javascript
// Load a recipe from JSON.
ServerEvents.recipes(event => {
	// Pass the recipe filter, old input and replacement.
	event.replaceInput(
		{ id: 'minecraft:diamond_hoe' },
		'minecraft:diamond',
		'minecraft:emerald'
	)
	// Pass the recipe filter, old result and replacement.
	event.replaceOutput(
		{ id: 'minecraft:iron_hoe' },
		'minecraft:iron_hoe',
		'minecraft:diamond_hoe'
	)
	event
		.custom({
			type: 'minecraft:crafting_shapeless',
			ingredients: [{ item: 'minecraft:iron_ingot' }, { item: 'minecraft:flint' }],
			result: { item: 'minecraft:flint_and_steel' }
		})
		.id('kubejs:steel_json')
		.group('tools')
	event
		// Pass the result, pattern rows and ingredient key.
		.shaped('minecraft:diamond_pickaxe', ['DDD', ' S ', ' S '], {
			D: 'minecraft:diamond',
			S: 'minecraft:stick'
		})
		.id('kubejs:pick')
		.merge({ group: 'pickaxes' })
})
```

## What it does

A shapeless recipe built with `event.custom` matched iron and flint and produced flint and steel. The recipe retained the group assigned by `.group('tools')`.
