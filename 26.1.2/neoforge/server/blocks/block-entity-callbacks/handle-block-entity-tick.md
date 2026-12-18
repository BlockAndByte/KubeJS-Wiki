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

```javascript
// Handle BlockEvents.blockEntityTick with the callback below.
// Type, tick handler.
BlockEvents.blockEntityTick('example:ticking_block', event => {
	// Get block using the values below.
	// Key, value.
	event.block.entity.data.putBoolean('callback_seen', true)
})
```

## What it does

Writes a boolean marker to the custom block entity each time its registered callback runs. The listener writes the marker. The startup script enables ticking independently.
