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

`kubejs/server_scripts/player-tick.js`

```javascript
// Listen for player ticks.
let playerSeen = false
PlayerEvents.tick(event => {
	if (playerSeen) return
	playerSeen = true
	console.info('player tick')
})
```

## What it does

A server script using `PlayerEvents.tick` received the player tick after login. The test used a flag to run work once.
