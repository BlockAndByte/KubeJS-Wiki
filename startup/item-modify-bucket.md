---
layout: wiki
title: "Set bucket entity data"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:salmon_bucket', item => {
		item.setBucketEntityData({ Health: 2 })
	})
})
```

## What it does

The salmon bucket stores health 2 in its bucket entity data.
