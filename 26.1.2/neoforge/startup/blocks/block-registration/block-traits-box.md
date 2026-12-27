---
title: Measure a half-height outline
topic_id: core.startup.block-traits-box
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-box.example
section: Startup scripts
related:
  - core.startup.block-water
  - core.startup.block-traits-thin
  - core.startup.block-spawns
  - core.startup.block-traits-collision
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

## Syntax

`event.create(id).box(minX, minY, minZ, maxX, maxY, maxZ)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_traits_box'` | Registry name for the new entry. |
| `minX` | `0` | Lower bound on the X axis. |
| `minY` | `0` | Lower bound on the Y axis. |
| `minZ` | `0` | Lower bound on the Z axis. |
| `maxX` | `16` | Upper bound on the X axis. |
| `maxY` | `8` | Upper bound on the Y axis. |
| `maxZ` | `16` | Upper bound on the Z axis. |

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`event.server.overworld()`

Runs when the server finishes loading.

`event.server.overworld()` Returns the server’s Overworld.

## Examples

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_box with the settings below.
	// Minimum X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	event.create('kubejs:block_traits_box').box(0, 0, 0, 16, 8, 16)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_box'
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
		const state = block.defaultBlockState()
		// Level, block position.
		console.info('block-traits-box ' + state.getShape(level, pos).bounds().maxY)
	} catch (e) {
		console.info('STARTFAIL block-traits-box ' + e)
	}
})
```

### Example with optional settings

Replace `event.create('kubejs:block_traits_box')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_traits_box').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

A box ending at Y = 8 in the 16-unit model spans half a block. The maximum Y coordinate of the outline is `0.5`.
