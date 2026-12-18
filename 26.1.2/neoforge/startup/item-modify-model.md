---
title: Set default model data
topic_id: core.startup.item-modify-model
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-model.example
section: Startup scripts
related:
  - core.startup.item-modify-state
  - core.startup.item-modify-data
  - core.startup.item-modify-potion-contents
  - core.startup.item-modify-tool
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:quartz and apply the changes in the callback.
	event.modify('minecraft:quartz', item => {
		// Type, values.
		item.setCustomModelData('float', [1.5])
	})
})
```

## What it does

Quartz has a float value of `1.5` in its custom model data.
