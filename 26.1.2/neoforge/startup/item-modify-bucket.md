---
title: Set bucket entity data
topic_id: core.startup.item-modify-bucket
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-bucket.example
section: Startup scripts
related:
  - core.startup.item-modify-block-data
  - core.startup.item-modify-styled-lore
  - core.startup.item-modify-resist
  - core.startup.item-modify-state
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:salmon_bucket and apply the changes in the callback.
	event.modify('minecraft:salmon_bucket', item => {
		item.bucketEntityData = { Health: 2 }
	})
})
```

## What it does

The salmon bucket stores health 2 in its bucket entity data.
