---
title: "Read inventory changes"
topic_id: core.server.inventory-changed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-changed.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/inventory-changed.js`

```javascript
// Read inventory changes.
PlayerEvents.inventoryChanged(event => {
	if (event.slot === -1)
		console.info('CORE1201 changed ' + event.slot + '/' + event.item.id + ' END')
})
```

## What it does

Taking a crafting result and collecting a furnace result both delivered the matching `event.item.id` with `event.slot` equal to -1. Check the slot before using it as an inventory index. The change event reported slot 5 and the apple supplied for that slot. An inventory listener reported one change when the stack changed. A data-only update left the count at zero.
