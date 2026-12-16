---
layout: wiki
title: "Set food properties from an object"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:sweet_berries', item => {
		item.setFood({ nutrition: 4, saturation: 3, canAlwaysEat: true })
	})
})
```

## What it does

Sweet berries now provide 4 nutrition and 3 saturation points. The food component allows eating at full hunger.
