---
layout: wiki
title: "Show the unbreakable property"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:iron_hoe', item => {
		item.setUnbreakableWithTooltip()
	})
})
```

## What it does

The iron hoe has the unbreakable component. Only the component’s presence was checked.
