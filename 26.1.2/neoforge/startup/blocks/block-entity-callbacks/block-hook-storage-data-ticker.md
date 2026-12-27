---
title: Check a block entity ticker
topic_id: core.startup.block-hook-storage-data-ticker
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-data-ticker.example
section: Startup scripts
related:
  - core.startup.block-hook-storage-data-unticked
  - core.startup.block-hook-storage-data-unknown
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_ticker`. Right-click it while holding stone and check the server log.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_storage_data_ticker'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`be.blockState.getTicker(level, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `be.level` | World where the operation takes place. |
| `type` | `be.type` | Block entity type whose update handler is requested. |

`be.blockState.getTicker(be.level, be.type)` Level, block entity type.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_data_ticker with the settings below.
	event
		.create('kubejs:block_hook_storage_data_ticker')
		.blockEntity(info => {
			info.ticking()
		})
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Level, block entity type.
			const result = String(be.blockState.getTicker(be.level, be.type) != null)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_storage_data_ticker')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_storage_data_ticker').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Enables ticking and asks the block state for its server ticker. The log shows `true` for a non-null ticker. This check does not measure tick intervals.
