---
title: Include dye in the tooltip
topic_id: core.startup.item-modify-dyed-tooltip
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-dyed-tooltip.example
section: Startup scripts
related:
  - core.startup.item-modify-hidden
  - core.startup.item-modify-hide
  - core.startup.item-modify-unbreakable
  - core.startup.item-modify-read
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:leather_boots and apply the changes in the callback.
	event.modify('minecraft:leather_boots', item => {
		item.dyedColorWithTooltip = 0x1155aa
	})
})
```

## What it does

The default dye component on leather boots stores the color `#1155AA`. The server check covers the color value only.
