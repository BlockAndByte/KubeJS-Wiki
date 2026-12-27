---
title: Check a full opaque block
topic_id: core.startup.block-traits-solid
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-solid.example
section: Startup scripts
related:
  - core.startup.block-tagboth
  - core.startup.block-traits-dry
  - core.startup.block-traits-full
  - core.startup.block-traits-cutout
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

## Syntax

`event.create(id).fullBlock(enabled).opaque(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_traits_solid'` | Registry name for the new entry. |
| `fullBlock.enabled` | `true` | Controls whether the block is treated as a full block. |
| `opaque.enabled` | `true` | Controls whether the block is treated as opaque. |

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
	// Register kubejs:block_traits_solid with the settings below.
	event.create('kubejs:block_traits_solid').fullBlock(true).opaque(true)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_solid'
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
		const state = block.defaultBlockState()
		console.info(
			'block-traits-solid ' +
				// Level, block position.
				(state.canOcclude() + ' / ' + state.isCollisionShapeFullBlock(level, pos))
		)
	} catch (e) {
		console.info('STARTFAIL block-traits-solid ' + e)
	}
})
```

### Example with optional settings

Replace `event.create('kubejs:block_traits_solid')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_traits_solid').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The default state reports both occlusion and a full collision cube. The two `true` values appear in that order.
