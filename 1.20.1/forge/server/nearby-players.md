---
title: "Find players near a block"
topic_id: core.server.nearby-players
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nearby-players.example1
---

Save this in `kubejs/server_scripts/nearby-players.js`. Start the server.

## Syntax

`PlayerEvents.loggedIn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.loggedIn` fires. |

`target.getPlayersInRadius()`

`target.getPlayersInRadius(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `4` | Search radius in blocks. |

Receives the login event for the player who joined.

`target.getPlayersInRadius()` Count players in the default search box.

## Example

```javascript
// Check who is near a block when a player joins.
PlayerEvents.loggedIn(event => {
	// Move eight blocks east, keeping the same height and north-south position.
	const target = event.player.block.offset(8, 0, 0)
	// Count players in the default search box.
	const nearby = target.getPlayersInRadius()
	// Narrow the search to a four-block margin.
	const close = target.getPlayersInRadius(4)
	console.info('nearby ' + nearby.size() + '/' + close.size())
})
```

## What it does

Join a world and look for `nearby` in the server log. In a single-player world, a block eight blocks east of the player reported one player with the default range and zero with a four-block margin. The search box extends along each axis. A diagonal offset of seven blocks east and seven south still included the player at the default range. A block ten blocks east needed a larger range, such as twelve.
