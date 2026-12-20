---
title: "Grant a player a stage"
topic_id: core.server.add-stage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-stage.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

The server listens for `stagecheck`. The matching sender must send the message to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/add-stage.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('stagecheck', event => {
	const s = event.player.server
	const Grid = Java.loadClass('net.minecraft.world.inventory.TransientCraftingContainer')
	const p = event.player

	const stages = p.stages
	const ID = Java.loadClass('net.minecraft.resources.ResourceLocation')
	function check(id, key, items) {
		// Grant a player a stage.
		const grid = new Grid(p.inventoryMenu, 3, 3)
		items.forEach((v, i) => {
			// Grant a player a stage.
			if (v) grid.setItem(i, Item.of('minecraft:' + v))
		})
		const r = s.recipeManager.byKey(new ID('minecraft:' + id)).get()
		// Grant a player a stage.
		const result = () => r.assemble(grid, s.registryAccess())
		console.info(
			'CORE1201 ' +
				key +
				' ' +
				[
					// Grant a player a stage.
					r.matches(grid, s.overworld()),
					result().isEmpty(),
					stages.add(key),
					stages.add(key),
					result().id,
					result().count,
					stages.remove(key),
					result().isEmpty()
				].join('/') +
				' END'
		)
	}
	// Grant a player a stage.
	check('diamond_pickaxe', 'mining', [
		'diamond',
		'diamond',
		'diamond',
		null,
		'stick',
		null,
		null,
		'stick'
	])
	// Grant a player a stage.
	check('birch_planks', 'wood', ['birch_log'])
	// Grant a player a stage.
	stages.set('one', true)
	stages.toggle('two')
	stages.toggle('one')
	const prev = stages.has('two') && !stages.has('one')
	stages.replace(['three', 'four'])
	console.info(
		'CORE1201 stages ' +
			[
				prev,
				stages.has('two'),
				stages.all.size(),
				stages.has('four'),
				stages.clear(),
				stages.clear()
			].join('/') +
			' END'
	)
	stages.replace(['mine', 'fish'])
	stages.sync()
})
```

## What it does

Calling `player.stages.add('mining')` returned true the first time and false when already present. Calling `player.stages.remove('mining')` removed the stage. `Stages.get(player)` returned `player.stages`. A second object from `Stages.create(player)` saw the same stage changes. `stages.set('wood', true)` added the stage and returned true. Repeating the call returned false. Passing false removed the stage once, with the same return pattern. On a connected player, `event.addGameStage()` updated both `event.hasGameStage()` and the player’s stages. Calling `event.removeGameStage()` cleared both.
