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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/player-login.js`

```javascript
// Read a joining player.
PlayerEvents.loggedIn(event => {
	console.info('CORE1201 join ' + event.player.username + ' END')
})
```

## What it does

In `PlayerEvents.loggedIn`, `event.player.username` returned the name of the player entering the integrated server.
