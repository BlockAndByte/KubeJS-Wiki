---
title: Set block entity data
topic_id: core.startup.item-modify-block-data
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-block-data.example
section: Startup scripts
related:
  - core.startup.item-modify-instrument
  - core.startup.item-modify-note
  - core.startup.item-modify-styled-lore
  - core.startup.item-modify-bucket
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:orange_shulker_box and apply the changes in the callback.
	event.modify('minecraft:orange_shulker_box', item => {
		// Type, data.
		item.setBlockEntityData('minecraft:shulker_box', { CustomName: 'Garden' })
	})
})
```

## What it does

The orange shulker box item’s block entity data includes the stored custom name `Garden`.
