---
title: "Change mining speed"
topic_id: core.startup.dig-speed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.dig-speed.example1
---

Save this in `kubejs/startup_scripts/dig-speed.js`. Restart the server.

## Syntax

`item.digSpeed` changes the existing pickaxe’s mining speed.

## Example

```javascript
// Change the mining tool at startup.
ItemEvents.modification(event => {
	// Choose the iron pickaxe and set its speed in the callback.
	event.modify('minecraft:iron_pickaxe', item => item.digSpeed = 12)
})
```

## What it does

The iron pickaxe reported speed 12 in its item properties and against a stone block.
