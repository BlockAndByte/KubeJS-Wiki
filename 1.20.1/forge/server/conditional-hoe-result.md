---
title: "Require a minimum stack size for the result"
topic_id: core.server.conditional-hoe-result
kind: guide
folders:
  - server_scripts
examples:
  - core.server.conditional-hoe-result.example1
---

Save this in `kubejs/server_scripts/conditional-hoe-result.js`. Start the server.

## Syntax

`event.shaped(output, pattern, key).modifyResult(callback).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_hoe'` | The item or stack produced by the recipe. |
| `pattern` | Array shown in the example | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{D:'minecraft:diamond',S:'minecraft:stick'}` | Maps each letter in the pattern to an ingredient. |
| `callback` | `(grid,result) => { … }` | Calculates the final stack when the recipe is crafted. |
| `id` | `'minecraft:diamond_hoe'` | Sets the recipe identifier. |

The callback receives the grid and the proposed result. Returning `Item.empty` hides the result when either stick stack has fewer than two sticks.

## Example

```javascript
// Edit server recipes.
ServerEvents.recipes(event=>{
	// Remove the original diamond hoe recipe.
	event.remove({id:'minecraft:diamond_hoe'})
	// Set the diamond hoe output, arrange the pattern, and map diamonds and sticks.
	event.shaped('minecraft:diamond_hoe',[
		'DD',
		' S',
		' S'
	// Map D to diamonds and S to sticks, then inspect the grid and proposed output.
	],{D:'minecraft:diamond',S:'minecraft:stick'}).modifyResult((grid,result)=>{
		// Collect both stick stacks.
		const sticks=grid.findAll('minecraft:stick')
		return sticks.length===2&&sticks.every(stack=>stack.count>1)?result:Item.empty
	}).id('minecraft:diamond_hoe')
})
```

## What it does

Both stick slots must hold at least two sticks to show the diamond hoe as the assembled result. With fewer sticks in either slot, the shape still matched and the assembled output was empty. This checks stack size only. It does not set the number of items consumed.
