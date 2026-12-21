---
title: "Choose the first block entity tick"
topic_id: core.server.ticker-frequency
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.ticker-frequency.example1
  - core.server.ticker-frequency.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/ticker-frequency.js`

## Syntax

`new Ticker(info, frequency, offset, callback, server)` configures the interval and phase. The example advances the ticker manually.

## Examples

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// Register the clock block and retain its builder.
	event.create('clock_tile').blockEntity(info => {
		global.slotInfo = info
		info.initialData({ ticks: 0 })
	})
})
```

`kubejs/server_scripts/ticker-frequency.js`

```javascript
// Choose the first block entity tick.
ServerEvents.loaded(event => {
	// Load the block entity ticker.
	const Ticker = Java.loadClass('dev.latvian.mods.kubejs.block.entity.BlockEntityJSTicker')
	// Use the Overworld.
	const l = event.server.overworld()
	// Choose the first block entity tick.
	const b = l.getBlock(0, 80, 0)
	b.set('kubejs:clock_tile')
	// Read the clock entity.
	const be = b.entity
	// Collect callback ticks.
	const calls = []
	// Choose the first block entity tick.
	const ticker = new Ticker(global.slotInfo, 3, 1, tile => calls.push(tile.tick), true)
	// Save the starting tick.
	const start = be.tick
	// Choose the first block entity tick.
	for (var i = 0; i < 9; i++) ticker.tick(l, b.pos, b.blockState, be)
	console.info(
		'metadata ' +
			[
				ticker.info() === global.slotInfo,
				ticker.frequency(),
				ticker.offset(),
				ticker.server(),
				ticker.callback() != null
			].join('/')
	)
	console.info('ticks ' + [start, calls.join(','), be.tick].join('/'))
})
```

## What it does

With a frequency of three and an offset of one, the callback ran at ticks 1, 4 and 7. The block entity tick counter advanced on all nine calls, including those that skipped the callback.
