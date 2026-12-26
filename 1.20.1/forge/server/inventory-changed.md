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

`kubejs/server_scripts/inventory-changed.js`

## Syntax

`PlayerEvents.inventoryChanged(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.inventoryChanged` fires. |

The example reads `event.slot` from the callback parameter.

## Example

```javascript
// Read inventory changes.
PlayerEvents.inventoryChanged(event => {
	if (event.slot === -1)
		console.info('changed ' + event.slot + '/' + event.item.id)
})
```

## What it does

The script logs only changes with `event.slot` equal to `-1`. Taking crafting and furnace outputs both supplied the result ID with that value. Check for it before using the slot as an inventory index.
