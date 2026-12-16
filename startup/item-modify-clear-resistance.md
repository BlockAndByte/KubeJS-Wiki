---
layout: wiki
title: "Clear damage resistance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:netherite_scrap', item => {
		item.clearDamageResistance()
	})
})
```

## What it does

The damage resistance component is absent from a new netherite scrap stack.
