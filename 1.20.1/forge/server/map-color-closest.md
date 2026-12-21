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

`kubejs/server_scripts/map-color-closest.js`

## Syntax

`Maps.findClosest(rgb)` selects the nearest map color. The sample checks exact RGB values for the 16 wool colors.

## Example

```javascript
// Find the closest map color.
ServerEvents.loaded(event => {
	// Load the map color helper.
	const Maps = Java.loadClass('dev.latvian.mods.kubejs.block.MapColorHelper')
	// Access dye constants.
	const Dyes = Java.loadClass('net.minecraft.world.item.DyeColor')
	// Access the vanilla wool blocks.
	const Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
	// List the sixteen dye names.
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
		// Look up the dye.
		const dye = Dyes[key]
		// Read its Minecraft map color.
		const raw = dye.getMapColor()
		// Recover the corresponding helper.
		const helper = Maps.reverse(raw)
		if (Maps.of(dye) === raw && Maps.of(helper.name()) === raw) round++
		if (Maps.findClosest(raw.col).color() === raw) nearest++
		if (helper.apply(Blocks.STONE.defaultBlockState()) === raw) matches++
	})
	console.info('dyes ' + [round, nearest, matches].join('/'))
	console.info(
		'unknown ' +
			[
				Maps.reverse(Maps.of('unknown')).name(),
				Maps.reverse(Maps.of('COLOR_RED')).name()
			].join('/')
	)
})
```

## What it does

The `findClosest()` method of `dev.latvian.mods.kubejs.block.MapColorHelper` selected the original map color when given its exact RGB value for each of the 16 wool dyes. Other RGB values were outside this check.
