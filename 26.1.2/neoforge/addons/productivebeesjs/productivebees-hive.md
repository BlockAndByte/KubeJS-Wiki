---
title: Detect a position without a hive
topic_id: addon.productivebeesjs.productivebees-hive
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-hive.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the block at the feet of a player standing in open air.

## Syntax

`ProductiveBees.getHiveBeeCount(level, position)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `event.player.level` | World where the operation takes place. |
| `position` | `position` | Block position in the level. |

`ProductiveBees.getHiveBeeCount(level, position)` checks the block at the given position. This example uses the player’s feet on login.

## Example

```javascript
// Ask for the bee count when a player joins.
PlayerEvents.loggedIn(event => {
	// Read the position occupied by the player.
	const position = event.player.blockPosition()
	// Level, pos.
	console.info('Hive count at feet ' + ProductiveBees.getHiveBeeCount(event.player.level, position))
})
```

## What it does

A position with no block entity returned minus one. Do not interpret that result as a hive containing zero bees.
