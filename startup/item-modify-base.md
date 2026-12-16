---
layout: wiki
title: "Set a default base color"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:shield', item => {
		item.setBaseColor('red')
	})
})
```

## What it does

The shield’s base color is red.
