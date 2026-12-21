---
title: Choose a durability bar color
topic_id: core.startup.item-color
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-color.example
section: Startup scripts
related:
  - core.startup.item-snow-check
  - core.startup.item-remainder
  - core.startup.item-jukebox
  - core.startup.item-rarity
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.barColor(callback)` takes a function that receives the stack and returns a KubeJS color. Here `Color.rgba(red, green, blue, alpha)` supplies opaque green.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_color with the settings below.
	event
		.create('kubejs:item_color')
		.maxDamage(60)
		// Red, green, blue, alpha.
		.barColor(stack => Color.rgba(0, 255, 0, 255))
})
```

## What it does

The color callback returns green (`65280` or `#00FF00`). Return a KubeJS color such as `Color.rgba(0, 255, 0, 255)`.

## Issues

> Returning the number `0x00FF00` from the callback raised a `ClassCastException` when the bar color was queried.
