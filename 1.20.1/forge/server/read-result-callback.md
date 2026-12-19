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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/read-result-callback.js`

```javascript
// Check for a crafting result callback.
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

On the server, `recipe.kjs$getModifyResult() != null` was true for both KubeJS recipes registered with a result callback.
