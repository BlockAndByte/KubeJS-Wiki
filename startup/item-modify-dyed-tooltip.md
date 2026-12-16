---
layout: wiki
title: "Include dye in the tooltip"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:leather_boots', item => {
		item.setDyedColorWithTooltip(0x1155aa)
	})
})
```

## What it does

The default dye component on leather boots stores the color `#1155AA`. The server check covers the color value only.
