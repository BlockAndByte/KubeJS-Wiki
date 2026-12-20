---
title: "Check which crafting changes reach the client"
topic_id: core.client.recipe-sync
kind: guide
folders:
  - client_scripts
examples:
  - core.client.recipe-sync.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/recipe-sync.js`

```javascript
// Check which crafting changes reach the client.
let ticks = 0
ClientEvents.tick(event => {
	if (!Client.player || !Client.level) return
	ticks++
	if (ticks === 40) {
		var check = name => {
			var r = Client.level.recipeManager.byKey(Utils.id('minecraft:' + name)).get()
			console.info(
				'CORE1201 ' +
					name +
					' ' +
					[
						r.kjs$getStage(),
						r.kjs$getIngredientActions().size(),
						r.kjs$getModifyResult() == null
					].join('/') +
					' END'
			)
		}
		check('diamond_pickaxe')
		check('birch_planks')
	}
})
```

## What it does

The client received the mining stage on a shaped pickaxe and the wood stage on shapeless planks. Each recipe retained its ingredient action. The result callbacks were present on the dedicated server and absent from both client copies. Keep result-changing logic on the server. A direct serializer check on a diamond pickaxe and birch planks preserved the stage and one ingredient action on each recipe. The original result callback was absent from both decoded copies.
