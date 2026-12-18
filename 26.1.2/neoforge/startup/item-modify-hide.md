---
title: Hide the default tooltip
topic_id: core.startup.item-modify-hide
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-hide.example
section: Startup scripts
related:
  - core.startup.item-modify-repair
  - core.startup.item-modify-hidden
  - core.startup.item-modify-dyed-tooltip
  - core.startup.item-modify-unbreakable
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:kelp and apply the changes in the callback.
	event.modify('minecraft:kelp', item => {
		item.setTooltipHidden()
	})
})
```

## What it does

The kelp tooltip display component has its hide flag enabled.
