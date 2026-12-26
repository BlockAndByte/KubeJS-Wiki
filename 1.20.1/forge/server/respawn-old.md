---
title: "Read the previous player after respawn"
topic_id: core.server.respawn-old
kind: guide
folders:
  - server_scripts
examples:
  - core.server.respawn-old.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/respawn-old.js`

## Syntax

`PlayerEvents.respawned(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.respawned` fires. |

`event.oldPlayer.uuid.equals(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `event.player.uuid` | Second value to compare. |

## Example

```javascript
// Read the previous player after respawn.
PlayerEvents.respawned(event => {
	console.info(
		'old ' +
			[
				event.oldPlayer !== event.player,
				event.oldPlayer.uuid.equals(event.player.uuid),
				event.oldPlayer.isAlive(),
				event.player.isAlive()
			].join('/')
	)
})
```

## What it does

The event supplied different objects in `event.oldPlayer` and `event.player`. The old player was dead and the new one alive. Their UUIDs matched. A constructed event retained the supplied previous player and a true keep-data flag.
