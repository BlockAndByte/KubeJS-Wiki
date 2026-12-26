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

## Syntax

`event.shaped(output, pattern, key).id(id).merge(fields)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_pickaxe'` | Item or stack produced by the recipe. |
| `pattern` | `['DDD', ' S ', ' S ']` | Rows of the crafting grid, starting at the top. |
| `key` | `{ D: 'minecraft:diamond', S: 'minecraft:stick' }` | Maps each pattern letter to an ingredient. |
| `id` | `'kubejs:pick'` | Sets the recipe identifier. |
| `fields` | `{ group: 'pickaxes' }` | Fields to add or replace while retaining other fields. |

Pass the fields to merge into the recipe. Look for the group on `kubejs:pick`. This shared script edits both hoe recipes and adds flint and steel and diamond pickaxe recipes.

## Example

```javascript
// Merge recipe fields.
ServerEvents.recipes(event => {
	// Select recipes by filter, then give the input to match and its replacement.
	event.replaceInput(
		{ id: 'minecraft:diamond_hoe' },
		'minecraft:diamond',
		'minecraft:emerald'
	)
	// Select recipes by filter, then give the output to match and its replacement.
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
