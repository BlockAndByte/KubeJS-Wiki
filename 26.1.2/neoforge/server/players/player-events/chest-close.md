---
title: Track a chest closing
topic_id: core.server.chest-close
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chest-close.example
section: Server scripts
related:
  - core.server.logout
  - core.server.player-tick
  - core.server.chest-open
  - core.server.inventory-slot
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.chestClosed(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.chestClosed` fires. |

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Handle PlayerEvents.chestClosed with the callback below.
PlayerEvents.chestClosed(event => {
	console.info(
		'chestClosed ' +
			event.player.name.string +
			' ' +
			(event.block ? event.block.id : 'no block') +
			' slots=' +
			event.inventory.containerSize
	)
})
```

## What it does

Logs the player name, block ID and number of inventory slots when a chest menu closes. A placed chest returned `minecraft:chest`. A chest menu opened from a standalone inventory returned `null` for `event.block`, so the script checks for a block first. Both inventories held 27 slots.
