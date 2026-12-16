---
layout: wiki
title: "Disable repair by combining"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:iron_shovel', item => {
		item.disableRepair()
	})
})
```

## What it does

The iron shovel reports `false` for combination repair.
