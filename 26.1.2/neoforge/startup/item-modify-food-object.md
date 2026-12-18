---
title: Set food properties from an object
topic_id: core.startup.item-modify-food-object
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-food-object.example
section: Startup scripts
related:
  - core.startup.item-modify-potion-contents
  - core.startup.item-modify-tool
  - core.startup.item-modify-damage
  - core.startup.item-modify-entity
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:sweet_berries and apply the changes in the callback.
	event.modify('minecraft:sweet_berries', item => {
		item.food = { nutrition: 4, saturation: 3, canAlwaysEat: true }
	})
})
```

## What it does

Sweet berries now provide 4 nutrition and 3 saturation points. The food component allows eating at full hunger.
