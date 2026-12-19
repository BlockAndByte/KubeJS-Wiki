---
title: "Find the closest map color"
topic_id: core.server.map-color-closest
kind: guide
folders:
  - server_scripts
examples:
  - core.server.map-color-closest.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/map-color-closest.js`

```javascript
// Find the closest map color.
ServerEvents.loaded(event => {
	const Maps = Java.loadClass('dev.latvian.mods.kubejs.block.MapColorHelper')
	const Dyes = Java.loadClass('net.minecraft.world.item.DyeColor')
	const Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
	const names = [
		'WHITE',
		'ORANGE',
		'MAGENTA',
		'LIGHT_BLUE',
		'YELLOW',
		'LIME',
		'PINK',
		'GRAY',
		'LIGHT_GRAY',
		'CYAN',
		'PURPLE',
		'BLUE',
		'BROWN',
		'GREEN',
		'RED',
		'BLACK'
	]
	let round = 0
	let nearest = 0
	let matches = 0
	names.forEach(key => {
		const dye = Dyes[key]
		const raw = dye.getMapColor()
		const helper = Maps.reverse(raw)
		if (Maps.of(dye) === raw && Maps.of(helper.name()) === raw) round++
		if (Maps.findClosest(raw.col).color() === raw) nearest++
		if (helper.apply(Blocks.STONE.defaultBlockState()) === raw) matches++
	})
	console.info('CORE1201 dyes ' + [round, nearest, matches].join('/') + ' END')
	console.info(
		'CORE1201 unknown ' +
			[
				Maps.reverse(Maps.of('unknown')).name(),
				Maps.reverse(Maps.of('COLOR_RED')).name()
			].join('/') +
			' END'
	)
})
```

## What it does

The `findClosest()` method of `dev.latvian.mods.kubejs.block.MapColorHelper` selected the original map color when given its exact RGB value for each of the 16 wool dyes. Other RGB values were outside this check.
