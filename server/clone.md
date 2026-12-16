---
layout: wiki
title: "Inspect a player clone"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle PlayerEvents.cloned with the callback below.
PlayerEvents.cloned(event => {
	console.info(
		'cloned ' +
			event.getOldPlayer().getName().getString() +
			' to ' +
			event.getEntity().getName().getString() +
			' keep=' +
			event.getKeepData()
	)
})
```

## What it does

Logs the old and replacement player names and the keep-data flag. In the death test the names matched and `keep` was `false`.
