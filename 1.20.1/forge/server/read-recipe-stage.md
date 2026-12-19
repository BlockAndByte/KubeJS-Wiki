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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/read-recipe-stage.js`

```javascript
// Read a loaded recipe stage.
ServerEvents.loaded(event => {
	function check(name) {
		const r = event.server.recipeManager.byKey(Utils.id('minecraft:' + name)).get()
		console.info(
			'CORE1201 ' +
				name +
				' ' +
				[
					r.kjs$getStage(),
					r.kjs$getIngredientActions().size(),
					r.kjs$getModifyResult() != null
				].join('/') +
				' END'
		)
	}
	check('diamond_pickaxe')
	check('birch_planks')
})
```

## What it does

On a loaded KubeJS crafting recipe, `recipe.kjs$getStage()` returned the stage name for both a shaped pickaxe and shapeless birch planks.
