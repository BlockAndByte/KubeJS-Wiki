---
title: Check for a missing block placer
topic_id: core.startup.block-hook-storage-data-placer
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-data-placer.example
section: Startup scripts
related:
  - core.startup.block-hook-storage-data-unticked
  - core.startup.block-hook-storage-data-unknown
  - core.startup.block-hook-storage-data-packet
  - core.startup.block-hook-storage-data-handler
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_placer`. Right-click it while holding stone and check the server log.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_storage_data_placer'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`info.initialData(data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `data` | `{}` | Fields present when the entry is first created. |

Check `be.placer` for `null` when placing blocks by command.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_data_placer with the settings below.
	event
		.create('kubejs:block_hook_storage_data_placer')
		.blockEntity(info => {
			info.initialData({})
		})
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Check whether the block has no recorded placer.
			const result = String(be.placer == null)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_storage_data_placer')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_storage_data_placer').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Checks whether a block placed without a player has a placer. The log shows `true` for the null check. Use this guard before reading player properties.
