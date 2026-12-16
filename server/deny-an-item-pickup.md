---
layout: wiki
title: "Deny an item pickup"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle ItemEvents.canPickUp with the callback below.
ItemEvents.canPickUp('minecraft:feather', event => {
	// Cancel this event.
	event.cancel()
})
```

## What it does

Denies feather pickup. The control leaves stick pickup allowed.
