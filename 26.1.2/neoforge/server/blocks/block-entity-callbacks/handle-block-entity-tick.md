---
title: Handle a block entity tick
topic_id: core.server.handle-block-entity-tick
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-block-entity-tick.example
section: Server scripts
related:
  - core.startup.block-hook-storage-data-packet
  - core.startup.block-hook-storage-data-handler
  - core.startup.block-hook-storage-data-named
  - core.startup.block-hook-storage-data-tag
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

First [register the ticking block entity](../../../startup/blocks/block-entities/register-block-entity.md).

Listen for the same block ID in a server script. The verified callback reads the event's block and entity, then writes a boolean marker to its data.

## Syntax

`BlockEvents.blockEntityTick(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'example:ticking_block'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `BlockEvents.blockEntityTick` fires. |

`event.block.entity.data.putBoolean(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'callback_seen'` | Name under which the value is stored. |
| `value` | `true` | Value stored under the specified key. |

Write `callback_seen` on the block entity supplied by the event. The startup registration determines how often this runs.

`event.block.entity.data.putBoolean('callback_seen', true)` Key, value.

## Example

```javascript
// Handle BlockEvents.blockEntityTick with the callback below.
// Type, tick handler.
BlockEvents.blockEntityTick('example:ticking_block', event => {
	// Set the callback_seen marker to true on this block entity.
	event.block.entity.data.putBoolean('callback_seen', true)
})
```

## What it does

Writes a boolean marker to the custom block entity each time its registered callback runs. The listener writes the marker. The startup script enables ticking independently.
