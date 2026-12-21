---
title: "Control which item can replace a block"
topic_id: core.startup.replaceable
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.replaceable.example1
---

Save this in `kubejs/startup_scripts/replaceable.js`. Restart the server.

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`.canBeReplaced(callback)` returns the decision for the held item. This example permits stone.

## Example

```javascript
// Select the block registry and supply the callback.
StartupEvents.registry('block', event => {
	// Register a pad that only permits stone to replace it.
	event.create('pad').canBeReplaced(ctx => ctx.item.id === 'minecraft:stone')
})
```

## What it does

Placing stone on the pad replaced it. Placing oak planks on the pad left it in place and put the planks above it.
