---
title: Read a block name on the server
topic_id: core.startup.block-hook-storage-data-named
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-data-named.example
section: Startup scripts
related:
  - core.startup.block-hook-storage-data-handler
  - core.server.handle-block-entity-tick
  - core.startup.block-hook-storage-data-tag
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_named`. Right-click it while holding stone and check the server log.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`info.initialData({})`

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_data_named with the settings below.
	event
		.create('kubejs:block_hook_storage_data_named')
		.displayName(Text.of('Garden Box'))
		.blockEntity(info => {
			info.initialData({})
		})
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Read the block name as text.
			const result = String(be.blockState.block.name.string)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Sets the display name to Garden Box. Reading the name on the isolated test server returned the translation key `block.kubejs.block_hook_storage_data_named`. The client display has not been checked.
