---
title: "Look up a map color by name"
topic_id: core.server.map-color-lookup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.map-color-lookup.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/map-color-lookup.js`

## Syntax

`Maps.of(name)` resolves a map color. Use `Maps.reverse(color)` to recover the helper.

## Example

```javascript
// Look up a map color by name.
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

With `dev.latvian.mods.kubejs.block.MapColorHelper` loaded as Maps, `Maps.of('COLOR_RED')` resolved to color_red. An unknown name returned none. Calling `Maps.reverse(color).name()` recovered a working lookup name for each of the 16 dye map colors.
