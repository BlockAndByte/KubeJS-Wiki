---
title: "Find an online player"
topic_id: core.server.player-lookup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-lookup.example1
---

Save this in `kubejs/server_scripts/player-lookup.js` and join the world after the server loads the script.

## Syntax

`player.server.getPlayer(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `player.username` | Name of the player to find. |

`server.getPlayer(name)` looks up a connected player by username. Check for a missing result before accessing its properties.

## Example

```javascript
// Find an online player.
PlayerEvents.loggedIn(event => {
	// Use the player who joined.
	const player = event.player
	// Look up the player by username.
	const found = player.server.getPlayer(player.username)
	console.info('Same player: ' + (found != null && found.uuid.equals(player.uuid)))
})
```

## What it does

The lookup returned a player with the same UUID as the player who joined.
