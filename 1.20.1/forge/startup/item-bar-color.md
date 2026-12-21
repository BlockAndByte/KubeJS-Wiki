---
title: "Set the durability bar color"
topic_id: core.startup.item-bar-color
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-bar-color.example1
---

Save this in `kubejs/startup_scripts/item-bar-color.js`. Restart the server.

## Syntax

`.barColor(callback)` receives the stack and returns a color for its durability bar.

## Example

```javascript
// Choose the item registry and provide its callback.
StartupEvents.registry('item', event => {
	// Make a glowing item with twelve durability.
	event.create('charge').maxDamage(12).glow(true).fireResistant(false)
		.barColor(stack => Color.of(0xff0000))
})
```

## What it does

The damaged item reported a visible bar with RGB value `0xff0000`.

## Issues

> Returning a bare number from the color callback caused a type error. Return a color object with `Color.of`.
