---
title: "Read durations with explicit units"
topic_id: core.server.temporal-amount
kind: guide
folders:
  - server_scripts
examples:
  - core.server.temporal-amount.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/temporal-amount.js`

```javascript
// Read durations with explicit units.
ServerEvents.loaded(event => {
	const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const states = Helpers.getAllBlockStates()
	const B = Java.loadClass('net.minecraft.world.level.block.Blocks')
	const keys = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackJS').getTypeToStacks()
	const time = Helpers.getTemporalAmount('1m 3s')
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

On the Java class `dev.latvian.mods.kubejs.util.UtilsJS`, `getTemporalAmount('1m 3s').toMillis()` returned 63000. The tick-duration helper returned 1260 for the same string. The numeric argument 50 to `getTemporalAmount()` meant 50 milliseconds. The string `8t` returned a duration of eight ticks.
