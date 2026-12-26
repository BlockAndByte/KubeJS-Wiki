---
title: Run every 100 player ticks
topic_id: core.server.player-tick
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-tick.example
section: Server scripts
related:
  - core.server.login
  - core.server.logout
  - core.server.chest-close
  - core.server.chest-open
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.tick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.tick` fires. |

`PlayerEvents.tick(callback)` runs for each player. The remainder check skips tick counts that are not multiples of 100.

## Example

```javascript
// Run this handler on each matching game tick.
PlayerEvents.tick(event => {
	if (event.entity.tickCount % 100 !== 0) return
	console.info('tick ' + event.entity.name.string)
})
```

## What it does

Checks the player’s tick count and logs a name each time it is divisible by 100.
