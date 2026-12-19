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
