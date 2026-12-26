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

## Syntax

`event.shapeless(output, ingredients).stage(name).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'4x minecraft:birch_planks'` | The item or stack produced by the recipe. |
| `ingredients` | `['#minecraft:birch_logs']` | The ingredients to consume. Their order in the grid does not matter. |
| `name` | `'wood'` | Stage whose presence is being checked. |
| `id` | `'minecraft:birch_planks'` | Sets the recipe identifier. |

The stage name is `wood`. This call sets a requirement. [Grant the stage](add-stage.md) separately with `player.stages.add('wood')`.

## Example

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

A birch log matched the recipe before the grant. It produced four planks only while the player held `wood`.
