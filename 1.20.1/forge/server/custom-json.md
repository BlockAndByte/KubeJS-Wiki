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

## Syntax

`event.custom(json).id(id).group(group)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | <details class="argument-value"><summary>View object</summary><code>{&#10;  type: 'minecraft:crafting_shapeless',&#10;  ingredients: [{ item: 'minecraft:iron_ingot' }, { item: 'minecraft:flint' }],&#10;  result: { item: 'minecraft:flint_and_steel' }&#10;}</code></details> | JSON definition to register. |
| `id` | `'kubejs:steel_json'` | Sets the recipe identifier. |
| `group` | `'tools'` | Recipe book group for related recipes. |

Supply a recipe object with its type, ingredients and result. Look for `kubejs:steel_json`. This shared script edits both hoe recipes and adds flint and steel and diamond pickaxe recipes.

## Example

```javascript
// Load a recipe from JSON.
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

A shapeless recipe built with `event.custom` matched iron and flint and produced flint and steel. The recipe retained the group assigned by `.group('tools')`.
