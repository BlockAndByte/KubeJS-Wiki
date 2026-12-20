---
title: "Count ingredient actions on a loaded recipe"
topic_id: core.server.read-ingredient-actions
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-ingredient-actions.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/read-ingredient-actions.js`

```javascript
// Count ingredient actions on a loaded recipe.
ServerEvents.loaded(event => {
	function check(name) {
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

Use `recipe.kjs$getIngredientActions().size()` on a KubeJS crafting recipe. Keeping an ingredient added one action to each tested recipe.
