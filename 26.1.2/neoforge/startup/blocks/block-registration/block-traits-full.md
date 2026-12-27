---
title: Check collision with fullBlock disabled
topic_id: core.startup.block-traits-full
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-full.example
section: Startup scripts
related:
  - core.startup.block-traits-dry
  - core.startup.block-traits-solid
  - core.startup.block-traits-cutout
  - core.startup.block-traits-occlusion
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

## Syntax

`state.isCollisionShapeFullBlock(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World where the operation takes place. |
| `pos` | `pos` | Block position in the level. |

`event.create(id).fullBlock(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_traits_full'` | Registry name for the new entry. |
| `enabled` | `false` | Controls whether the block is treated as a full block. |

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

The server check calls `state.isCollisionShapeFullBlock(level, pos)` to measure the result of changing the builder flag alone.

Runs when the server finishes loading.

`state.isCollisionShapeFullBlock(level, pos)` Level, block position.

## Examples

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_full with the settings below.
	event.create('kubejs:block_traits_full').fullBlock(false)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_full'
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
		const state = block.defaultBlockState()
		// Level, block position.
		console.info('block-traits-full ' + state.isCollisionShapeFullBlock(level, pos))
	} catch (e) {
		console.info('STARTFAIL block-traits-full ' + e)
	}
})
```

### Example with optional settings

Replace `event.create('kubejs:block_traits_full')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_traits_full').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Calling `fullBlock(false)` alone leaves the default collision shape a full cube. To change the shape, supply a [smaller box](block-traits-thin.md).
