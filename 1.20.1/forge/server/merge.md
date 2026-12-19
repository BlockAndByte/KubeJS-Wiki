---
title: "Merge recipe fields"
topic_id: core.recipes.merge
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.merge.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/merge.js`

```javascript
// Merge recipe fields.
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

Adding `.merge({group:'pickaxes'})` to the diamond pickaxe recipe set its group to `pickaxes`. The diamond and stick pattern still produced a diamond pickaxe.
