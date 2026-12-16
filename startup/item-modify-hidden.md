---
layout: wiki
title: "Hide additional item details"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:golden_boots', item => {
		item.setAdditionalTooltipHidden()
	})
})
```

## What it does

The tooltip display on golden boots lists five hidden components.
