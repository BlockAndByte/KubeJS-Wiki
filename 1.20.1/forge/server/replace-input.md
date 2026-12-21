---
title: "Replace a recipe input"
topic_id: core.recipes.replace-input
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.replace-input.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/replace-input.js`

This shared script edits both hoe recipes and adds flint and steel and diamond pickaxe recipes.

## Syntax

`event.replaceInput(filter, original, replacement)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:diamond_hoe' }` | Selects the recipes this call applies to. |
| `original` | `'minecraft:diamond'` | The value to match in the selected recipes. |
| `replacement` | `'minecraft:emerald'` | The new value to use in its place. |

## Example

```javascript
// Replace a recipe input.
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

Use `event.replaceInput` with a recipe filter, a matching ingredient and its replacement. On a single hoe recipe, the replacement matched and the original input stopped matching. The recipe kept its ID and output. Make this change during `ServerEvents.recipes`. In `ServerEvents.loaded`, calling `replaceInput()` on the already loaded pickaxe and plank recipes returned `false`. Both still matched their original ingredients.
