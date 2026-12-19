---
title: "Change armor protection"
topic_id: core.startup.armor-protection
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.armor-protection.example1
---

Save this in `kubejs/startup_scripts/armor-protection.js`. Restart the server.

```javascript
// Change an existing armor item.
ItemEvents.modification(event => {
	// Select a diamond chestplate and set its protection.
	event.modify('minecraft:diamond_chestplate', item => {
		item.setArmorProtection(11)
	})
})
```

## What it does

The equipped chest-slot modifier reported 11 armor points.
