---
title: "Require a stage for a shaped recipe"
topic_id: core.recipes.stage-shaped
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.stage-shaped.example1
---

Save this in `kubejs/server_scripts/stage-shaped.js`. Start the server.

```javascript
// Handle recipe loading.
ServerEvents.recipes(event => {
	// Remove the existing diamond pickaxe recipe.
	event.remove({id:'minecraft:diamond_pickaxe'})
	// Supply the pickaxe result, three pattern rows and the ingredient key.
	event.shaped('minecraft:diamond_pickaxe',[
		'DDD',
		' S ',
		' S '
	// Use diamonds for D and sticks for S and require the mining stage.
	],{D:'minecraft:diamond',S:'minecraft:stick'}).stage('mining').id('minecraft:diamond_pickaxe')
})
```

## What it does

The grid still matched without the mining stage, but the result was empty. After the player gained mining, the result was a diamond pickaxe. Removing the stage blocked the output again. This script sets the requirement. Grant the stage separately with `player.stages.add('mining')`. In a separate integrated player check, a copy of the diamond pickaxe recipe matched the grid before the required stage was granted. Assembly returned an empty stack before the grant, a pickaxe while the player held the stage and an empty stack after removal.
