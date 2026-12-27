---
title: Deliver a block event locally
topic_id: core.startup.block-hook-storage-data-handler
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-data-handler.example
section: Startup scripts
related:
  - core.startup.block-hook-storage-data-placer
  - core.startup.block-hook-storage-data-packet
  - core.server.handle-block-entity-tick
  - core.startup.block-hook-storage-data-named
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_handler`. Right-click it while holding stone and check the server log.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_storage_data_handler'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`be.triggerEvent(id, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `11` | Numeric code that selects the event handler. |
| `value` | `7` | Data passed to the event handler. |

`be.triggerEvent(id, value)` sends 7 to handler 11. Read the stored number from `visits`.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_data_handler with the settings below.
	event
		.create('kubejs:block_hook_storage_data_handler')
		.blockEntity(info => {
			// info.eventHandler: event ID, callback. putInt: key, value.
			info.eventHandler(11, (entity, value) => entity.data.putInt('visits', value))
		})
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Store the int or result in result.
			// be.triggerEvent: event ID, data. getIntOr: key, fallback.
			const result = String(be.triggerEvent(11, 7) + ' / ' + be.data.getIntOr('visits', 0))
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_storage_data_handler')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_storage_data_handler').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Registers handler `11` and calls it directly with a value of `7`. The log shows `true / 7` because the handler ran and wrote the value to the block entity.
