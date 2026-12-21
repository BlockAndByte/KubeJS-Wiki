---
title: "Name an item based on damage"
topic_id: core.startup.dynamic-item-name
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.dynamic-item-name.example1
---

Save this in `kubejs/startup_scripts/dynamic-item-name.js`. Restart the server.

## Syntax

`.name(callback)` receives the current stack and returns the display component.

## Example

```javascript
// Choose the item registry and provide its callback.
StartupEvents.registry('item', event => {
	// Make a glowing item with twelve durability.
	event.create('charge').maxDamage(12).glow(true).fireResistant(false)
		.name(stack => Text.of(stack.damaged ? 'Used' : 'Full'))
})
```

## What it does

The item name changed from Full to Used after three damage points.
