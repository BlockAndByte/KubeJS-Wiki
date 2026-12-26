---
title: Track a menu closing
topic_id: core.server.inventory-close
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-close.example
section: Server scripts
related:
  - core.server.chest-open
  - core.server.inventory-slot
  - core.server.inventory-open
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.inventoryClosed(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.inventoryClosed` fires. |

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Handle PlayerEvents.inventoryClosed with the callback below.
PlayerEvents.inventoryClosed(event => {
	console.info(
		'inventoryClosed ' +
			event.player.name.string +
			' ' +
			event.inventoryContainer.containerId
	)
})
```

## What it does

Logs the player name and the same menu ID seen when that menu opened.
