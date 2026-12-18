---
title: Set a goat horn instrument
topic_id: core.startup.item-modify-instrument
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-instrument.example
section: Startup scripts
related:
  - core.startup.item-modify-map-color
  - core.startup.item-modify-repair-cost
  - core.startup.item-modify-note
  - core.startup.item-modify-block-data
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:goat_horn and apply the changes in the callback.
	event.modify('minecraft:goat_horn', item => {
		item.instrument = 'minecraft:ponder_goat_horn'
	})
})
```

## What it does

The goat horn’s instrument component references `minecraft:ponder_goat_horn`.
