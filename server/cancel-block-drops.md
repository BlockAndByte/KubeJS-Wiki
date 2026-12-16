---
layout: wiki
title: "Cancel block drops"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle BlockEvents.drops with the callback below.
BlockEvents.drops('minecraft:stone', event => {
	// Cancel this event.
	event.cancel()
})
```

## What it does

Cancels the stone drop event. The dirt drop event remains uncancelled.
