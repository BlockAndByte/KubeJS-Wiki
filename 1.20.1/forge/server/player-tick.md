---
title: "Listen for player ticks"
topic_id: core.server.player-tick
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-tick.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/player-tick.js`

```javascript
// Listen for player ticks.
let playerSeen = false
PlayerEvents.tick(event => {
	if (playerSeen) return
	playerSeen = true
	console.info('CORE1201 player tick END')
})
```

## What it does

A server script using `PlayerEvents.tick` received the player tick after login. The test used a flag to run work once.
