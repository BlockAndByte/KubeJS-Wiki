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

`kubejs/client_scripts/recipe-sync.js`

This script inspects existing recipes. It assumes the server still has the vanilla diamond pickaxe and birch planks IDs. To reproduce the stage values, use the server examples for [the pickaxe](../server/stage-shaped.md) and [birch planks](../server/stage-shapeless.md).

## Syntax

`ClientEvents.tick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.tick` fires. |

`Utils.id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:' + name` | Sets the identifier. |

Runs on each client tick.

## Example

```javascript
// Check which crafting changes reach the client.
let ticks = 0
// Wait for 40 ticks with a player and level before inspecting the recipes.
ClientEvents.tick(event => {
	if (!Client.player || !Client.level) return
	ticks++
	if (ticks === 40) {
		var check = name => {
			var r = Client.level.recipeManager.byKey(Utils.id('minecraft:' + name)).get()
			console.info(
				'' +
					name +
					' ' +
					[
						r.kjs$getStage(),
						r.kjs$getIngredientActions().size(),
						r.kjs$getModifyResult() == null
					].join('/')
			)
		}
		check('diamond_pickaxe')
		check('birch_planks')
	}
})
```

## What it does

On the 40th client tick with a player and level available, the script logs each recipe’s stage, ingredient action count and whether its result callback is missing.

The server used for comparison also supplied one ingredient action and a result callback per recipe. The client retained the stages and actions, but both result callbacks were absent. Keep result-changing logic on the server.
