---
title: "Synchronize stages to the client"
topic_id: core.server.sync-stages
kind: guide
folders:
  - server_scripts
examples:
  - core.server.sync-stages.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('stagecheck')` once from a client tick handler.

`kubejs/server_scripts/sync-stages.js`

Use a disposable player. This example clears existing stages and does not restore them.

## Syntax

`stages.sync()` sends the current stage set after replacement. The receiving client was checked separately.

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
		// Synchronize stages to the client.
		const grid = new Grid(p.inventoryMenu, 3, 3)
		items.forEach((v, i) => {
			// Synchronize stages to the client.
			if (v) grid.setItem(i, Item.of('minecraft:' + v))
		})
		// Look up the vanilla recipe.
		const r = s.recipeManager.byKey(new ID('minecraft:' + id)).get()
		// Synchronize stages to the client.
		const result = () => r.assemble(grid, s.registryAccess())
		console.info(
			'' +
				key +
				' ' +
				[
					// Synchronize stages to the client.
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
	// Synchronize stages to the client.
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
	// Synchronize stages to the client.
	check('birch_planks', 'wood', ['birch_log'])
	// Synchronize stages to the client.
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

After the server called `player.stages.sync()`, the client reported both entries through `Client.player.stages.has`. This was checked with a connected player. Forge fake players cannot hold stages in this build.

## Issues

> Replacing or clearing stages also removed ordinary player tags in the core-only setup. Use named changes when other tags must survive.
