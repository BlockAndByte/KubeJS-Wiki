---
title: Set durability bar width
topic_id: core.startup.item-width
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-width.example
section: Startup scripts
related:
  - core.startup.item-component
  - core.startup.item-lifespan
  - core.startup.item-gaze
  - core.startup.item-piglin
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.maxDamage(60)` gives the item durability. `.barWidth(callback)` receives the stack and returns the bar width.

## Example

```javascript
// Target the item registry and use the callback to register entries.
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
