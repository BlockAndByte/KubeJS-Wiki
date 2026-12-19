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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/respawn.js`

```javascript
// Read a respawned player.
PlayerEvents.respawned(event =>
	console.info('CORE1201 respawn ' + event.keepData + '/' + event.player.health + ' END')
)
```

## What it does

With immediate respawn enabled, the death and respawn gave `event.keepData` false and `event.player.health` 20. The client confirmed the player was alive.
