---
title: Set a default repair cost
topic_id: core.startup.item-modify-repair-cost
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-repair-cost.example
section: Startup scripts
related:
  - core.startup.item-modify-seed
  - core.startup.item-modify-map-color
  - core.startup.item-modify-instrument
  - core.startup.item-modify-note
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:golden_pickaxe and apply the changes in the callback.
	event.modify('minecraft:golden_pickaxe', item => {
		item.repairCost = 5
	})
})
```

## What it does

A golden pickaxe starts with a repair cost value of 5.
