---
layout: wiki
title: "Log a player leaving"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when a player logs out.
PlayerEvents.loggedOut(event => {
	console.info('loggedOut ' + event.getEntity().getName().getString())
})
```

## What it does

Prints the departing player’s name when the server handles the logout event. The callback was verified by passing a logout event to the KubeJS handler. Closing the integrated client immediately did not consistently produce a server log line.
