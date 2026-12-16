---
layout: wiki
title: "Add a custom item name"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:prismarine_crystals', item => {
		item.setCustomName(Text.of('Sea glass'))
	})
})
```

## What it does

The custom name on a new stack of prismarine crystals is `Sea glass`.
