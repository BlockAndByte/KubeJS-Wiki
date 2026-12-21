---
title: "Set movement factors on a block"
topic_id: core.startup.block-movement
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-movement.example1
---

Save this in `kubejs/startup_scripts/block-movement.js`. Restart the server.

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`.slipperiness(value)` controls friction. Movement speed and jump factors are independent.

## Example

```javascript
// Select the block registry and provide the callback.
StartupEvents.registry('block', event => {
	// Register the ledge as unbreakable.
	event.create('ledge').unbreakable().requiresTool(false)
		.slipperiness(0.75).speedFactor(0.5).jumpFactor(1.25)
})
```

## What it does

The ledge reported friction 0.75, speed factor 0.5 and jump factor 1.25.
