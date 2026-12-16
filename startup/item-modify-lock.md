---
layout: wiki
title: "Set a default container lock"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:white_shulker_box', item => {
		item.setLockCode({ items: 'minecraft:diamond_hoe' })
	})
})
```

## What it does

The white shulker box’s lock predicate references `minecraft:diamond_hoe`. This check only reads the stored lock.
