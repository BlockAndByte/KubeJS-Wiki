---
title: Read block entity update data
topic_id: core.startup.block-hook-storage-data-tag
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-data-tag.example
section: Startup scripts
related:
  - core.server.handle-block-entity-tick
  - core.startup.block-hook-storage-data-named
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_tag`. Right-click it while holding stone and check the server log.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_storage_data_tag'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`info.initialData(data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `data` | `{ visits: 7 }` | Fields present when the entry is first created. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_data_tag with the settings below.
	event
		.create('kubejs:block_hook_storage_data_tag')
		.blockEntity(info => {
			info.enableSync()
			info.initialData({ visits: 7 })
		})
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Store the to string result in result.
			const result = String(be.getUpdateTag(be.level.registryAccess()).toString())
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_storage_data_tag')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_storage_data_tag').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Enables synchronization and reads the update tag. The log shows `{data:{visits:7.0d}}`. The initial JavaScript number is stored as a double inside `data`.
