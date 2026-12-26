---
title: "Change the crafted stack"
topic_id: core.recipes.modify-result
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.modify-result.example1
---

Save this in `kubejs/server_scripts/modify-result.js`. Start the server.

## Syntax

`event.shaped(output, pattern, key).modifyResult(callback).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_hoe'` | The item or stack produced by the recipe. |
| `pattern` | `[ 'DD', ' S', ' S' ]` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{D:'minecraft:diamond', S:'minecraft:stick'}` | Maps each letter in the pattern to an ingredient. |
| `callback` | `(grid, result) => { … }` | Calculates the final stack when the recipe is crafted. |
| `id` | `'kubejs:dynamic_hoe'` | Sets the recipe identifier. |

The first argument to the callback is the crafting grid. Change the output stack in `result` and return it.

## Example

```javascript
// Replace the hoe recipe.
ServerEvents.recipes(event => {
	// Remove the original recipe ID.
	event.remove({id:'minecraft:diamond_hoe'})
	// Pass the output, grid rows and mapping.
	event.shaped('minecraft:diamond_hoe', [
		'DD',
		' S',
		' S'
	], {D:'minecraft:diamond', S:'minecraft:stick'})
		// Change the result stack before returning it.
		.modifyResult((grid, result) => {
			result.damageValue=3
			return result
		}).id('kubejs:dynamic_hoe')
})
```

## What it does

The crafted diamond hoe starts with three points of damage. The input pattern stays the same.
