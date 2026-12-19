---
title: "Set an attack speed modifier"
topic_id: core.startup.attack-speed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attack-speed.example1
---

Save this in `kubejs/startup_scripts/attack-speed.js`. Restart the server.

```javascript
// Modify the registered tool.
ItemEvents.modification(event => {
	// Select the hoe and adjust the speed modifier.
	event.modify('minecraft:diamond_hoe', item => {
		item.setAttackSpeed(-2)
	})
})
```

## What it does

The main-hand attack speed modifier reported minus two.
