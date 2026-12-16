---
layout: wiki
title: "Replace the default item name"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:flint', item => {
		item.setItemName(Text.of('Flint chip'))
	})
})
```

## What it does

The name of a new flint stack reads `Flint chip`.
