---
layout: wiki
title: "Set a default repair cost"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:golden_pickaxe', item => {
		item.setRepairCost(5)
	})
})
```

## What it does

A golden pickaxe starts with a repair cost value of 5.
