---
title: "Require a stage for a shapeless recipe"
topic_id: core.recipes.stage-shapeless
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.stage-shapeless.example1
---

Save this in `kubejs/server_scripts/stage-shapeless.js`. Start the server.

```javascript
// Handle recipe loading.
ServerEvents.recipes(event => {
	// Remove the existing birch plank recipe.
	event.remove({id:'minecraft:birch_planks'})
	// Set the result to four planks and the input to the birch logs tag and require wood.
	event.shapeless('4x minecraft:birch_planks',['#minecraft:birch_logs']).stage('wood').id('minecraft:birch_planks')
})
```

## What it does

A birch log returned four planks only while the player had the wood stage. Grant it separately with `player.stages.add('wood')`. In an integrated player check, a copy of the birch plank recipe matched the log before the stage was granted. Assembly returned four planks only while the player held the stage.
