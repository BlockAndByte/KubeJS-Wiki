---
title: Show the unbreakable property
topic_id: core.startup.item-modify-unbreakable-tooltip
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-unbreakable-tooltip.example
section: Startup scripts
related:
  - core.startup.item-modify-entity
  - core.startup.item-modify-potion-id
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:iron_hoe and apply the changes in the callback.
	event.modify('minecraft:iron_hoe', item => {
		item.setUnbreakableWithTooltip()
	})
})
```

## What it does

The iron hoe has the unbreakable component. Only the component’s presence was checked.
