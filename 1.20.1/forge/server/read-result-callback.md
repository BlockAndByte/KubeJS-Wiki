---
title: "Check for a crafting result callback"
topic_id: core.server.read-result-callback
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-result-callback.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/read-result-callback.js`

## Syntax

`r.kjs$getModifyResult() != null`

The third field checks for a result callback on the server. A recipe with only a stage does not demonstrate this check. Use KubeJS crafting recipes registered under `minecraft:diamond_pickaxe` and `minecraft:birch_planks`. This script only reads them. It does not register the recipes or their callbacks.

## Example

```javascript
// Check for a crafting result callback.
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

On the server, `recipe.kjs$getModifyResult() != null` was true for both KubeJS recipes registered with a result callback.
