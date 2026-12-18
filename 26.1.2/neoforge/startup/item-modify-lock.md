---
title: Set a default container lock
topic_id: core.startup.item-modify-lock
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-lock.example
section: Startup scripts
related:
  - core.startup.item-modify-components
  - core.startup.item-modify-base
  - core.startup.item-modify-loot
  - core.startup.item-modify-dyed
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:white_shulker_box and apply the changes in the callback.
	event.modify('minecraft:white_shulker_box', item => {
		item.lockCode = { items: 'minecraft:diamond_hoe' }
	})
})
```

## What it does

The white shulker box’s lock predicate references `minecraft:diamond_hoe`. This check only reads the stored lock.
