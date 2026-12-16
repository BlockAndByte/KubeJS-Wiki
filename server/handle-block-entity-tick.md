---
layout: wiki
title: "Handle a block entity tick"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

First [register the ticking block entity](../startup/register-block-entity.md).

Listen for the same block ID in a server script. The verified callback reads the event's block and entity, then writes a boolean marker to its data.

```javascript
// Handle BlockEvents.blockEntityTick with the callback below.
BlockEvents.blockEntityTick('example:ticking_block', event => {
	// Get block using the values below.
	event.getBlock().getEntity().data.putBoolean('callback_seen', true)
})
```

## What it does

Writes a boolean marker to the custom block entity each time its registered callback runs. The listener writes the marker. The startup script enables ticking independently.
