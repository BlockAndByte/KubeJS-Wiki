---
title: "Read a joining player"
topic_id: core.server.player-login
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-login.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/player-login.js`

```javascript
// Read a joining player.
PlayerEvents.loggedIn(event => {
	console.info('join ' + event.player.username)
})
```

## What it does

In `PlayerEvents.loggedIn`, `event.player.username` returned the name of the player entering the integrated server.
