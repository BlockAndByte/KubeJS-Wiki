---
title: "Count ingredient actions on a loaded recipe"
topic_id: core.server.read-ingredient-actions
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-ingredient-actions.example1
---

Replace both vanilla recipes with KubeJS crafting recipes before opening the world. The vanilla recipes lack the methods used here. If you see `Cannot find function kjs$getStage`, check that both replacements loaded under their original IDs.

Each log line shows the recipe name followed by `stage/action count/has result callback`. With one keep action and a result callback on each recipe, the test logged `diamond_pickaxe mining/1/true` and `birch_planks wood/1/true`.

`kubejs/server_scripts/read-ingredient-actions.js`

## Syntax

`r.kjs$getIngredientActions().size()`

Read the second field for the number of actions. The comparison recipes each had a keep action. Use KubeJS crafting recipes registered under `minecraft:diamond_pickaxe` and `minecraft:birch_planks`. This script only reads them. It does not register the recipes or their callbacks.

## Example

```javascript
// Count ingredient actions on a loaded recipe.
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

Use `recipe.kjs$getIngredientActions().size()` on a KubeJS crafting recipe. Keeping an ingredient added one action to each tested recipe.

The loaded shaped recipe did not expose `getIngredientActions()` in Forge 1.20.1. Keep the `kjs$` prefix for this lookup.
