---
title: Hide additional item details
topic_id: core.startup.item-modify-hidden
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-hidden.example
section: Startup scripts
related:
  - core.startup.item-modify-clear-resistance
  - core.startup.item-modify-repair
  - core.startup.item-modify-hide
  - core.startup.item-modify-dyed-tooltip
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:golden_boots and apply the changes in the callback.
	event.modify('minecraft:golden_boots', item => {
		item.setAdditionalTooltipHidden()
	})
})
```

## What it does

The tooltip display on golden boots lists five hidden components.
