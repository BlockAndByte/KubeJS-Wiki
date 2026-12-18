---
title: Set a default map color
topic_id: core.startup.item-modify-map-color
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-map-color.example
section: Startup scripts
related:
  - core.startup.item-modify-dyed
  - core.startup.item-modify-seed
  - core.startup.item-modify-repair-cost
  - core.startup.item-modify-instrument
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:filled_map and apply the changes in the callback.
	event.modify('minecraft:filled_map', item => {
		item.mapItemColor = 0x12ab34
	})
})
```

## What it does

The filled map’s color component stores `#12AB34` as `1223476`.
