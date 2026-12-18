---
title: Set initial damage
topic_id: core.startup.item-modify-damage
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-damage.example
section: Startup scripts
related:
  - core.startup.item-modify-tool
  - core.startup.item-modify-food-object
  - core.startup.item-modify-entity
  - core.startup.item-modify-potion-id
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:wooden_hoe and apply the changes in the callback.
	event.modify('minecraft:wooden_hoe', item => {
		item.damage = 6
	})
})
```

## What it does

New wooden hoes start with six points of damage.
