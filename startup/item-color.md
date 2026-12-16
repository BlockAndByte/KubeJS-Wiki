---
layout: wiki
title: "Choose a durability bar color"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_color with the settings below.
	event
		.create('kubejs:item_color')
		.maxDamage(60)
		.barColor(stack => Color.rgba(0, 255, 0, 255))
})
```

## What it does

The color callback returns green (`65280` or `#00FF00`). Return a KubeJS color such as `Color.rgba(0, 255, 0, 255)`.

## Issues

> Returning the number `0x00FF00` from the callback raised a `ClassCastException` when the bar color was queried.
