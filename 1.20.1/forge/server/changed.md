---
title: "Check whether a recipe changed"
topic_id: core.recipes.changed
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.changed.example1
---

Save this in `kubejs/server_scripts/changed.js`. Start the server.

```javascript
// Handle recipe loading.
ServerEvents.recipes(event => {
	// Select the diamond pickaxe recipe and supply the callback.
	event.forEachRecipe({id:'minecraft:diamond_pickaxe'},r=>{
		// Replace diamonds with iron ingots.
		const input=r.replaceInput('minecraft:diamond','minecraft:iron_ingot')
		// Replace the diamond pickaxe result with an iron pickaxe.
		const output=r.replaceOutput('minecraft:diamond_pickaxe','minecraft:iron_pickaxe')
	})
})
```

## What it does

The recipe's `hasChanged()` returned false before editing and true after the input and output replacements. Both replacement calls returned true.
