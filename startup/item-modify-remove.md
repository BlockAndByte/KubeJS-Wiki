---
layout: wiki
title: "Remove a default component"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:golden_shovel', item => {
		item.removeComponent('minecraft:repairable')
	})
})
```

## What it does

A new golden shovel has no repairable component.
