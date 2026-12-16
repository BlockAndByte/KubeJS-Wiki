---
layout: wiki
title: "Get the player running a public command"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info(
		'Get the player running a public command = ' + event.getPlayer().getName().getString()
	)
})
```

## What it does

Logs the invoking player’s name. Use the in-game chat to run this player-only example.
