---
title: "Find an online player by UUID"
topic_id: core.server.player-by-uuid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-by-uuid.example1
---

Save this in `kubejs/server_scripts/player-by-uuid.js`. Restart Minecraft and open a world.

## Syntax

`event.server.getPlayer(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `id` | Identifies the player to look up. |

Pass a UUID object or UUID text with or without hyphens. The example uses `event.player.uuid`.

## Example

```javascript
// Look up the player who just joined.
PlayerEvents.loggedIn(event => {
	// Use the joining player's unique identifier.
	const id = event.player.uuid
	// Look for a connected player with that identifier.
	const player = event.server.getPlayer(id)
	if (player != null) {
		// Log the name only if the lookup succeeded.
		console.info('Online player ' + player.username)
	}
})
```

## What it does

When someone joins, the server looks up their UUID and logs their username. If nobody online has that UUID, the lookup returns `null`. Check the result before reading the name.

## Issues

> On build 381, a full name and a partial name both raised a UUID length error. Use the UUID for this lookup.
