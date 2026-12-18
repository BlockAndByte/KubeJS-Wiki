---
title: Absorb a particle at stone
topic_id: addon.kubejs-oritech.oritech-impact-stone
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-impact-stone.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Absorb the particle while keeping its item.

```javascript
// Absorb the particle while keeping its item.
// ID, impact handler.
OritechEvents.particleImpact('minecraft:stone', event => {
	console.info('Impact on stone')
	// Return this impact result to the accelerator.
	event.absorb()
})
```

## What it does

The result consumed the particle and kept the item. A powered accelerator fired an apple through a ring, a motor and a sensor. The impact on stone triggered this handler. The accelerator still recorded the apple as its active item after impact.
