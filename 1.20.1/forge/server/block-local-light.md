---
title: "Read local brightness"
topic_id: core.server.block-local-light
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-local-light.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/block-local-light.js`

```javascript
// Read local brightness.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	// Read local brightness.
	const b = l.getBlock(0, 95, 0)
	b.set('minecraft:glowstone')
	// Read local brightness.
	const other = l.getBlock(1, 95, 0)
	other.set('minecraft:stone')
	const id = Utils.id('minecraft:glowstone')
	console.info(
		'CORE1201 eq ' +
			[
				// Read local brightness.
				b.specialEquals(id, false),
				// Read local brightness.
				b.specialEquals('minecraft:glowstone', true),
				// Read local brightness.
				b.specialEquals(other, true),
				b == 'minecraft:glowstone'
			].join('/') +
			' END'
	)
	console.info(
		// Read local brightness.
		'CORE1201 light ' + [b.getLight(), l.getBlock(0, 95, 0).getLight()].join('/') + ' END'
	)
})
```

## What it does

The call `block.getLight()` returned 15 at a glowstone block in the open. This is the brightness at the position, which can include skylight.
