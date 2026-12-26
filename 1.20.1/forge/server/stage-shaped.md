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

## Syntax

`event.shaped(output, pattern, key).stage(name).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_pickaxe'` | The item or stack produced by the recipe. |
| `pattern` | Array shown in the example | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{D:'minecraft:diamond',S:'minecraft:stick'}` | Maps each letter in the pattern to an ingredient. |
| `name` | `'mining'` | Stage whose presence is being checked. |
| `id` | `'minecraft:diamond_pickaxe'` | Sets the recipe identifier. |

The stage name is `mining`. This call sets a requirement. [Grant the stage](add-stage.md) separately with `player.stages.add('mining')`.

## Example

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

The grid matched before the grant, but the output was empty. Granting `mining` enabled the diamond pickaxe. Removing it blocked the output again.
