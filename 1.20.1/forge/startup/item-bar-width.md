---
title: "Set the durability bar width"
topic_id: core.startup.item-bar-width
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-bar-width.example1
---

Save this in `kubejs/startup_scripts/item-bar-width.js`. Restart the server.

## Syntax

`.barWidth(callback)` returns the requested bar width for the stack.

## Example

```javascript
// Choose the item registry and provide its callback.
StartupEvents.registry('item', event => {
	// Make a glowing item with twelve durability.
	event.create('charge').maxDamage(12).glow(true).fireResistant(false)
		.barWidth(stack => 7)
})
```

## What it does

The damaged stack reported a bar width of seven.
