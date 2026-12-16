---
layout: wiki
title: "Set durability bar width"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_width with the settings below.
	event
		.create('kubejs:item_width')
		.maxDamage(60)
		.barWidth(stack => 8)
})
```

## What it does

The bar width callback returns 8 for the registered item.
