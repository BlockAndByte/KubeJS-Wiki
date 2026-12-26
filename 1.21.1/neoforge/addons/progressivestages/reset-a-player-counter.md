---
title: "Reset a player counter"
topic_id: addon.progressivestages.reset-a-player-counter
kind: guide
addon_id: progressivestages
section: Addons
folders:
  - server_scripts
examples:
  - addon.progressivestages.reset-a-player-counter.example1
---

Requires [ProgressiveStages 3.2.0](overview.md).

Save this in `kubejs/server_scripts/progressivestages_reset-a-player-counter.js`. Restart Minecraft.

## Syntax

`ProgressiveStages.resetCounter(player, key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `key` | `'session_points'` | Key to look up or store. |

`ProgressiveStages.counter(player, key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `key` | `'session_points'` | Key to look up or store. |

`resetCounter(player, key)` clears the stored count. `counter(player, key)` reads its current value.

## Example

```javascript
// Reset a session counter when a player joins.
PlayerEvents.loggedIn(event => {
	// Reset the named counter for this player only.
	ProgressiveStages.resetCounter(event.player, 'session_points')
	// Read this player's counter after the reset.
	const points = ProgressiveStages.counter(event.player, 'session_points')
	console.info('Session points: ' + points)
})
```

## What it does

The login handler printed zero. In a separate check, a counter increased to two and returned to zero after reset.
