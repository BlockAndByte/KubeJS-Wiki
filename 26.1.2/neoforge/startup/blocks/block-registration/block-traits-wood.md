---
title: Check the wooden door type
topic_id: core.startup.block-traits-wood
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-wood.example
section: Startup scripts
related:
  - core.startup.block-traits-water
  - core.startup.block-traits-opaque
  - core.startup.block-traits-translucent
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

## Syntax

`event.create(id, type).wooden()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_traits_wood'` | The registry name for the new entry. |
| `type` | `'door'` | Selects the builder type. |

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`block.type().name()`

Runs when the server finishes loading.

## Examples

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_wood with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_traits_wood', 'door').wooden()
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_wood'
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
		const state = block.defaultBlockState()
		console.info('block-traits-wood ' + block.type().name())
	} catch (e) {
		console.info('STARTFAIL block-traits-wood ' + e)
	}
})
```

### Example with optional settings

Replace `event.create('kubejs:block_traits_wood', 'door')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_traits_wood', 'door').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

Registers a door with `wooden()` and reads its block set type. The server reports `oak`.
