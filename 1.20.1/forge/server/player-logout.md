---
title: "Read a departing player"
topic_id: core.server.player-logout
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-logout.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/player-logout.js`

```javascript
// Read a departing player.
PlayerEvents.loggedOut(event =>
	console.info('CORE1201 left ' + event.player.username + ' END')
)
```

## What it does

In `PlayerEvents.loggedOut`, the server received the same player name it saw at login. The server saw a single logout during shutdown.
