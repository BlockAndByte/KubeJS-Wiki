---
title: "Set tool durability"
topic_id: core.startup.max-damage
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.max-damage.example1
---

Save this in `kubejs/startup_scripts/max-damage.js`. Restart the server.

## Syntax

`item.maxDamage` sets the existing hoe’s durability limit.

## Example

```javascript
// Change an existing item at startup.
ItemEvents.modification(event => {
	// Choose the diamond hoe and set its durability in the callback.
	event.modify('minecraft:diamond_hoe', item => item.maxDamage = 1111)
})
```

## What it does

The diamond hoe reported maximum damage of 1,111 while the iron hoe retained 250.
