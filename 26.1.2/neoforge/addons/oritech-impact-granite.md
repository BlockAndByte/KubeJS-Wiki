---
title: Consume the particle and its item
topic_id: addon.kubejs-oritech.oritech-impact-granite
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-impact-granite.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Absorb both the particle and its item at granite.

```javascript
// Absorb both the particle and its item at granite.
// ID, impact handler.
OritechEvents.particleImpact('minecraft:granite', event => {
	console.info('Impact on granite')
	// Return this impact result to the accelerator.
	event.absorb(true)
})
```

## What it does

The result requested consumption of both the item and the particle. A powered accelerator fired an apple through a ring, a motor and a sensor. The impact on granite triggered this handler. The active item was empty after impact.
