---
title: "Find an item in the stack cache"
topic_id: core.server.stack-cache
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-cache.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/stack-cache.js`

## Syntax

`ItemStackJS.getTypeToStacks()` returns cached stack entries by type.

## Example

```javascript
// Find an item in the stack cache.
ServerEvents.loaded(event => {
	// Load the utility class.
	const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Read cached states.
	const states = Helpers.getAllBlockStates()
	// Access vanilla blocks.
	const B = Java.loadClass('net.minecraft.world.level.block.Blocks')
	// Read stacks by item type.
	const keys = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackJS').getTypeToStacks()
	// Parse minutes and seconds.
	const time = Helpers.getTemporalAmount('1m 3s')
	// Parse eight ticks.
	const ticks = Helpers.getTemporalAmount('8t')
	console.info(
		'cache ' +
			[
				states.contains(B.OAK_LOG.defaultBlockState()),
				states.contains(B.AIR.defaultBlockState()),
				keys.size() > 0,
				keys.containsKey(Utils.id('minecraft:diamond_hoe'))
			].join('/')
	)
	console.info(
		'time ' +
			[
				time.toMillis(),
				ticks.ticks(),
				Helpers.getTemporalAmount(50).toMillis(),
				Helpers.getTickDuration('1m 3s')
			].join('/')
	)
})
```

## What it does

The map from `getTypeToStacks()` on `dev.latvian.mods.kubejs.item.ItemStackJS` contained the key `Utils.id('minecraft:diamond_hoe')` after server startup.
