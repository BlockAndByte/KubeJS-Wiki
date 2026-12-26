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

`kubejs/server_scripts/block-local-light.js`

## Syntax

`b.getLight()`

`l.getBlock(x, y, z).getLight()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `0` | X coordinate. |
| `y` | `95` | Y coordinate. |
| `z` | `0` | Z coordinate. |

`b.getLight()` reads local light at the block position.

## Example

```javascript
// Read local brightness.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Read local brightness.
	const b = l.getBlock(0, 95, 0)
	b.set('minecraft:glowstone')
	// Read local brightness.
	const other = l.getBlock(1, 95, 0)
	other.set('minecraft:stone')
	// Build the glowstone identifier.
	const id = Utils.id('minecraft:glowstone')
	console.info(
		'eq ' +
			[
				// Read local brightness.
				b.specialEquals(id, false),
				// Read local brightness.
				b.specialEquals('minecraft:glowstone', true),
				// Read local brightness.
				b.specialEquals(other, true),
				b == 'minecraft:glowstone'
			].join('/')
	)
	console.info(
		// Read local brightness.
		'light ' + [b.getLight(), l.getBlock(0, 95, 0).getLight()].join('/')
	)
})
```

## What it does

The call `block.getLight()` returned 15 at a glowstone block in the open. This is the brightness at the position, which can include skylight.
