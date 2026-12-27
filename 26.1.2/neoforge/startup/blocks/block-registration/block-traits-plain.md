---
title: Read the default solid block behavior
topic_id: core.startup.block-traits-plain
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-plain.example
section: Startup scripts
related:
  - core.startup.block-spawns
  - core.startup.block-traits-collision
  - core.startup.register-a-light-emitting-block
  - core.startup.block-unbreakable
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

## Syntax

`event.create(id).fullBlock(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_traits_plain'` | Registry name for the new entry. |
| `enabled` | `true` | Controls whether the block is treated as a full block. |

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`block.defaultBlockState()`

Runs when the server finishes loading.

`block.defaultBlockState()` Read the default state without placing the block.

## Examples

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_plain with the settings below.
	event.create('kubejs:block_traits_plain').fullBlock(true)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_plain'
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
		const state = block.defaultBlockState()
		console.info(
			'block-traits-plain ' +
				// Level, block position.
				(state.isSuffocating(level, pos) +
					' / ' +
					// Level, block position.
					state.isViewBlocking(level, pos) +
					' / ' +
					// Level, block position.
					state.isRedstoneConductor(level, pos))
		)
	} catch (e) {
		console.info('STARTFAIL block-traits-plain ' + e)
	}
})
```

### Example with optional settings

Replace `event.create('kubejs:block_traits_plain')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_traits_plain').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The full block reports `true` for suffocation, view blocking and redstone conduction, in that order. Use this example to compare the cutout and translucent presets.
