---
layout: wiki
title: "Make a tool unbreakable"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:stone_hoe', item => {
		item.setUnbreakable()
	})
})
```

## What it does

The stone hoe has an unbreakable component.
