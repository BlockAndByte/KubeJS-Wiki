---
layout: wiki
title: "Set a default map color"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:filled_map', item => {
		item.setMapItemColor(0x12ab34)
	})
})
```

## What it does

The filled map’s color component stores `#12AB34` as `1223476`.
