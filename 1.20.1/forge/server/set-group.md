---
title: "Set the group of a shapeless recipe"
topic_id: core.recipes.set-group
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.set-group.example1
---

Save this in `kubejs/server_scripts/set-group.js`. Start the server.

```javascript
// Update crafting recipes.
ServerEvents.recipes(event=>{
	// Remove the original flint and steel recipe by ID.
	event.remove({id:'minecraft:flint_and_steel'})
	// Pass the output and ingredient list, then reuse the original recipe ID.
	const recipe=event.shapeless('minecraft:flint_and_steel',['minecraft:iron_ingot','minecraft:flint']).id('minecraft:flint_and_steel')
	// Assign the tools group.
	recipe.setGroup('tools')
})
```

## What it does

The rebuilt vanilla flint-and-steel recipe retained two ingredients and the tools group after loading. The loaded birch planks recipe returned `planks` from `getGroup()`. The shaped diamond pickaxe recipe returned `tools`. Calling `setGroup()` after the recipes had loaded left the original groups intact. Both tested recipes reported `MISC` as their recipe book category.
