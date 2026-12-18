---
title: Set default block properties
topic_id: core.startup.item-modify-state
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-state.example
section: Startup scripts
related:
  - core.startup.item-modify-bucket
  - core.startup.item-modify-resist
  - core.startup.item-modify-data
  - core.startup.item-modify-model
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:spruce_stairs and apply the changes in the callback.
	event.modify('minecraft:spruce_stairs', item => {
		item.blockStateProperties = { facing: 'west' }
	})
})
```

## What it does

The spruce stairs item stores `west` for the facing property.
