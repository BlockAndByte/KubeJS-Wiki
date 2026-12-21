---
title: "Read a loaded recipe stage"
topic_id: core.server.read-recipe-stage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-recipe-stage.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/read-recipe-stage.js`

## Syntax

`r.kjs$getStage()`

Read the first field for the required stage. See the [pickaxe](stage-shaped.md) and [planks](stage-shapeless.md) recipes. Use KubeJS crafting recipes registered under `minecraft:diamond_pickaxe` and `minecraft:birch_planks`. This script only reads them. It does not register the recipes or their callbacks.

## Example

```javascript
// Read a loaded recipe stage.
ServerEvents.loaded(event => {
	function check(name) {
		// Find the loaded recipe using its original Minecraft ID.
		const r = event.server.recipeManager.byKey(Utils.id('minecraft:' + name)).get()
		console.info(
			'' +
				name +
				' ' +
				[
					r.kjs$getStage(),
					r.kjs$getIngredientActions().size(),
					r.kjs$getModifyResult() != null
				].join('/')
		)
	}
	check('diamond_pickaxe')
	check('birch_planks')
})
```

## What it does

On a loaded KubeJS crafting recipe, `recipe.kjs$getStage()` returned the stage name for both a shaped pickaxe and shapeless birch planks.
