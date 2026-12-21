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

`info.initialData({ visits: 7 })`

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

## What it does

Enables synchronization and reads the update tag. The log shows `{data:{visits:7.0d}}`. The initial JavaScript number is stored as a double inside `data`.
