---
title: Disable repair by combining
topic_id: core.startup.item-modify-repair
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-repair.example
section: Startup scripts
related:
  - core.startup.item-modify-stack
  - core.startup.item-modify-clear-resistance
  - core.startup.item-modify-hidden
  - core.startup.item-modify-hide
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:iron_shovel and apply the changes in the callback.
	event.modify('minecraft:iron_shovel', item => {
		item.disableRepair()
	})
})
```

## What it does

The iron shovel reports `false` for combination repair.
