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

## Syntax

`r.hasChanged()`

Read the flag on the recipe object before and after an edit. The short example performs the edits. For the complete check, see the `changed` log in [the original result example](original-result.html).

## Example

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

The example replaces the diamond pickaxe ingredients and result with their iron equivalents. Both calls returned true. The separate flag check returned false before editing and true afterward.
