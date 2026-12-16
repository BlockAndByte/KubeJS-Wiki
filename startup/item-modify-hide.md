---
layout: wiki
title: "Hide the default tooltip"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:kelp', item => {
		item.setTooltipHidden()
	})
})
```

## What it does

The kelp tooltip display component has its hide flag enabled.
