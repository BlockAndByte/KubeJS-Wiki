---
title: Combine two separate outline boxes
topic_id: core.startup.block-traits-join
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-join.example
section: Startup scripts
related:
  - core.startup.block-dynamic-map
  - core.startup.block-instrument
  - core.startup.block-item
  - core.startup.block-copy
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

## Syntax

`event.create(id).box(minX, minY, minZ, maxX, maxY, maxZ).box(minX, minY, minZ, maxX, maxY, maxZ)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_traits_join'` | Registry name for the new entry. |
| `box.minX` | `0` | Lower bound on the X axis. |
| `box.minY` | `0` | Lower bound on the Y axis. |
| `box.minZ` | `0` | Lower bound on the Z axis. |
| `box.maxX` | `4` | Upper bound on the X axis. |
| `box.maxY` | `16` | Upper bound on the Y axis. |
| `box.maxZ` | `4` | Upper bound on the Z axis. |
| `box.minX (2)` | `12` | Lower bound on the X axis. |
| `box.minY (2)` | `0` | Lower bound on the Y axis. |
| `box.minZ (2)` | `12` | Lower bound on the Z axis. |
| `box.maxX (2)` | `16` | Upper bound on the X axis. |
| `box.maxY (2)` | `16` | Upper bound on the Y axis. |
| `box.maxZ (2)` | `16` | Upper bound on the Z axis. |

`state.getShape(level, position).toAabbs().size()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World where the operation takes place. |
| `position` | `pos` | Block position in the level. |

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`event.server.overworld()`

Chain two `.box(...)` calls to combine two outlines. Read `toAabbs().size()` on the resulting shape to count the boxes.

Runs when the server finishes loading.

`event.server.overworld()` Returns the server’s Overworld.

## Examples

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_join with the settings below.
	// Minimum X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	event.create('kubejs:block_traits_join').box(0, 0, 0, 4, 16, 4).box(12, 0, 12, 16, 16, 16)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_join'
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
		const state = block.defaultBlockState()
		// Level, block position.
		console.info('block-traits-join ' + state.getShape(level, pos).toAabbs().size())
	} catch (e) {
		console.info('STARTFAIL block-traits-join ' + e)
	}
})
```

### Example with optional settings

Replace `event.create('kubejs:block_traits_join')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_traits_join').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Defines two narrow posts at opposite corners of one block. The outline contains two separate boxes.
