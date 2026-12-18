---
layout: wiki
title: "Inspect a player respawn"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle PlayerEvents.respawned with the callback below.
PlayerEvents.respawned(event => {
	console.info(
		'respawned ' + event.entity.name.string + ' end=' + event.endConquered
	)
})
```

## What it does

A respawn following death logged `end=false`.
