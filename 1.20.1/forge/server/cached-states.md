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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/cached-states.js`

```javascript
// Look up cached block states.
ServerEvents.loaded(event => {
	const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const states = Helpers.getAllBlockStates()
	const B = Java.loadClass('net.minecraft.world.level.block.Blocks')
	const keys = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackJS').getTypeToStacks()
	const time = Helpers.getTemporalAmount('1m 3s')
	const ticks = Helpers.getTemporalAmount('8t')
	console.info(
		'CORE1201 cache ' +
			[
				states.contains(B.OAK_LOG.defaultBlockState()),
				states.contains(B.AIR.defaultBlockState()),
				keys.size() > 0,
				keys.containsKey(Utils.id('minecraft:diamond_hoe'))
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 time ' +
			[
				time.toMillis(),
				ticks.ticks(),
				Helpers.getTemporalAmount(50).toMillis(),
				Helpers.getTickDuration('1m 3s')
			].join('/') +
			' END'
	)
})
```

## What it does

Calling `getAllBlockStates()` on the Java class `dev.latvian.mods.kubejs.util.UtilsJS` returned a collection containing the default oak log and air states.
