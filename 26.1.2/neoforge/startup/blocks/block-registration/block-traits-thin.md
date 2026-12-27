---
title: Give a block a half-height collision box
topic_id: core.startup.block-traits-thin
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-thin.example
section: Startup scripts
related:
  - core.startup.block-conduction
  - core.startup.block-water
  - core.startup.block-traits-box
  - core.startup.block-spawns
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

## Syntax

`event.create(id).fullBlock(enabled).box(minX, minY, minZ, maxX, maxY, maxZ)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_traits_thin'` | Registry name for the new entry. |
| `enabled` | `false` | Controls whether the block is treated as a full block. |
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

`state.isCollisionShapeFullBlock(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World where the operation takes place. |
| `pos` | `pos` | Block position in the level. |

Runs when the server finishes loading.

`state.isCollisionShapeFullBlock(level, pos)` Level, block position.

## Examples

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_thin with the settings below.
	// Minimum X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	event.create('kubejs:block_traits_thin').fullBlock(false).box(0, 0, 0, 16, 8, 16)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_thin'
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
		const state = block.defaultBlockState()
		// Level, block position.
		console.info('block-traits-thin ' + state.isCollisionShapeFullBlock(level, pos))
	} catch (e) {
		console.info('STARTFAIL block-traits-thin ' + e)
	}
})
```

### Example with optional settings

Replace `event.create('kubejs:block_traits_thin')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_traits_thin').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Sets a box from Y = 0 to Y = 8. The resulting collision shape no longer fills the entire block.
