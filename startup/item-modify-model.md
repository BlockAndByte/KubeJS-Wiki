---
layout: wiki
title: "Set default model data"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:quartz', item => {
		item.setCustomModelData('float', [1.5])
	})
})
```

## What it does

Quartz has a float value of `1.5` in its custom model data.
