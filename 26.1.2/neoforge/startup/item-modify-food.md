---
title: Change nutrition and saturation
topic_id: core.startup.item-modify-food
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-food.example
section: Startup scripts
related:
  - core.startup.item-modify-rocket
  - core.startup.item-modify-rarity
  - core.startup.item-modify-remainder
  - core.startup.item-modify-durability
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:beetroot and apply the changes in the callback.
	event.modify('minecraft:beetroot', item => {
		// Nutrition, saturation.
		item.setFood(5, 0.5)
	})
})
```

## What it does

Beetroot has 5 nutrition and 5 saturation points after applying a 0.5 saturation modifier.
