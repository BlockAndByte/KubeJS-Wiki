---
title: "Check for a crafting result callback"
topic_id: core.server.read-result-callback
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-result-callback.example1
---

Replace both vanilla recipes with KubeJS crafting recipes before opening the world. The vanilla recipes lack the methods used here. If you see `Cannot find function kjs$getStage`, check that both replacements loaded under their original IDs.

Each log line shows the recipe name followed by `stage/action count/has result callback`. With one keep action and a result callback on each recipe, the test logged `diamond_pickaxe mining/1/true` and `birch_planks wood/1/true`.

`kubejs/server_scripts/read-result-callback.js`

## Syntax

`r.kjs$getModifyResult()`

The third field checks for a result callback on the server. A recipe with only a stage does not demonstrate this check. Use KubeJS crafting recipes registered under `minecraft:diamond_pickaxe` and `minecraft:birch_planks`. This script only reads them. It does not register the recipes or their callbacks.

## Example

```javascript
// Check for a crafting result callback.
ServerEvents.loaded(event => {
	function check(name) {
		// Find the loaded recipe using its original Minecraft ID.
		let r = event.server.recipeManager.byKey(Utils.id('minecraft:' + name)).get()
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

The loaded shaped recipe did not expose `getModifyResult()` in Forge 1.20.1. Keep the `kjs$` prefix for this lookup.
