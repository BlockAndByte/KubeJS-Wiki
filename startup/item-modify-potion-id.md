---
layout: wiki
title: "Set the default potion ID"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:lingering_potion', item => {
		item.setPotionId('minecraft:swiftness')
	})
})
```

## What it does

The default lingering potion holds Swiftness.
