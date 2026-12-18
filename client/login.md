---
layout: wiki
title: "Read the local player on login"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
// Run this handler when a player logs in.
ClientEvents.loggedIn(event => {
	console.info(
		'client loggedIn ' + event.player.name.string + ' ' + event.entity.type
	)
})
```

## What it does

Prints the local player name and `minecraft:player` when the client joins.
