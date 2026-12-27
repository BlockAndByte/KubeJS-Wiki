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

`event.create(id).displayName(text).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_storage_data_named'` | Registry name for the new entry. |
| `text` | `Text.of('Garden Box')` | Name shown in game for the registered entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`info.initialData(data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `data` | `{}` | Fields present when the entry is first created. |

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

For bold gold text with italics turned off, replace `Text.of('Garden Box')` with `Text.of('Garden Box').gold().bold().italic(false)`. Keep any following calls on the same component.

### Example with optional settings

Replace `event.create('kubejs:block_hook_storage_data_named')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_storage_data_named').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Sets the display name to Garden Box. Reading the name on the isolated test server returned the translation key `block.kubejs.block_hook_storage_data_named`. The client display has not been checked.
