---
title: Check for waterlogging support
topic_id: core.startup.block-traits-water
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-water.example
section: Startup scripts
related:
  - core.startup.block-traits-occlusion
  - core.startup.block-traits-empty
  - core.startup.block-traits-opaque
  - core.startup.block-traits-wood
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

## Syntax

`event.create(id).waterlogged()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_traits_water'` | Registry name for the new entry. |

`block.blockBuilder.canBeWaterlogged()`

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`event.server.overworld()`

Call `.waterlogged()` at registration. The second script checks support with `canBeWaterlogged()` on the builder.

Runs when the server finishes loading.

`event.server.overworld()` Returns the server’s Overworld.

## Examples

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_water with the settings below.
	event.create('kubejs:block_traits_water').waterlogged()
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_water'
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
		const state = block.defaultBlockState()
		console.info('block-traits-water ' + block.blockBuilder.canBeWaterlogged())
	} catch (e) {
		console.info('STARTFAIL block-traits-water ' + e)
	}
})
```

### Example with optional settings

Replace `event.create('kubejs:block_traits_water')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_traits_water').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Registers a waterloggable block. Its builder reports `true` from `canBeWaterlogged()`. This checks support before any water is placed.
