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

After joining, send `Client.player.sendData('stagecheck')` once from a client tick handler.

`kubejs/server_scripts/add-stage.js`

Use a disposable player. This example clears existing stages and does not restore them.

## Syntax

`stages.add(name)` returns whether the stage was newly added. The script adds the same key twice to show the difference.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('stagecheck', event => {
	// Read the active server.
	const s = event.player.server
	// Load the crafting grid class.
	const Grid = Java.loadClass('net.minecraft.world.inventory.TransientCraftingContainer')
	// Use the sender.
	const p = event.player

	// Access their stage set.
	const stages = p.stages
	// Load the recipe ID class.
	const ID = Java.loadClass('net.minecraft.resources.ResourceLocation')
	function check(id, key, items) {
		// Grant a player a stage.
		const grid = new Grid(p.inventoryMenu, 3, 3)
		items.forEach((v, i) => {
			// Grant a player a stage.
			if (v) grid.setItem(i, Item.of('minecraft:' + v))
		})
		// Look up the vanilla recipe.
		const r = s.recipeManager.byKey(new ID('minecraft:' + id)).get()
		// Grant a player a stage.
		const result = () => r.assemble(grid, s.registryAccess())
		console.info(
			'' +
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
				].join('/')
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
	// Record the toggle results before replacement.
	const prev = stages.has('two') && !stages.has('one')
	stages.replace(['three', 'four'])
	console.info(
		'stages ' +
			[
				prev,
				stages.has('two'),
				stages.all.size(),
				stages.has('four'),
				stages.clear(),
				stages.clear()
			].join('/')
	)
	stages.replace(['mine', 'fish'])
	stages.sync()
})
```

## What it does

Calling `player.stages.add('mining')` returned true the first time and false when already present. Calling `player.stages.remove('mining')` removed the stage. `Stages.get(player)` returned `player.stages`. A second object from `Stages.create(player)` saw the same stage changes. `stages.set('wood', true)` added the stage and returned true. Repeating the call returned false. Passing false removed the stage once, with the same return pattern. On a connected player, `event.addGameStage()` updated both `event.hasGameStage()` and the player’s stages. Calling `event.removeGameStage()` cleared both.
