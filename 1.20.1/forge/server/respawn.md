---
title: "Read a respawned player"
topic_id: core.server.respawn
kind: guide
folders:
  - server_scripts
examples:
  - core.server.respawn.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/respawn.js`

## Syntax

`PlayerEvents.respawned(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.respawned` fires. |

The example reads `event.keepData` from the callback parameter.

## Example

```javascript
// Read a respawned player.
PlayerEvents.respawned(event =>
	console.info('respawn ' + event.keepData + '/' + event.player.health)
)
```

## What it does

With immediate respawn enabled, the death and respawn gave `event.keepData` false and `event.player.health` 20. The client confirmed the player was alive.
