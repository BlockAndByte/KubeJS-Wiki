---
title: "Look up cached block states"
topic_id: core.server.cached-states
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cached-states.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/cached-states.js`

## Syntax

`Helpers.getAllBlockStates()` lists block states. The example compares successive lookups.

## Example

```javascript
// Look up cached block states.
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

Calling `getAllBlockStates()` on the Java class `dev.latvian.mods.kubejs.util.UtilsJS` returned a collection containing the default oak log and air states.
