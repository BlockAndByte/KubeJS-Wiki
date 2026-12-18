---
title: Set a default leather dye
topic_id: core.startup.item-modify-dyed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-dyed.example
section: Startup scripts
related:
  - core.startup.item-modify-lock
  - core.startup.item-modify-loot
  - core.startup.item-modify-seed
  - core.startup.item-modify-map-color
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:leather_leggings and apply the changes in the callback.
	event.modify('minecraft:leather_leggings', item => {
		item.dyedColor = 0x12ab34
	})
})
```

## What it does

New leather leggings store dye color `#12AB34`.
