---
layout: wiki
title: "Read the local player on logout"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
// Run this handler when a player logs out.
ClientEvents.loggedOut(event => {
	if (!event.getPlayer()) return
	console.info(
		'client loggedOut ' + event.getPlayer().getName().getString() + ' ' + event.getEntity().type
	)
})
```

## What it does

The callback can run without a player during startup. The guard skips that case. Disconnecting from the test world logged the local name and `minecraft:player`.
