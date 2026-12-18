---
title: Let a particle pass through andesite
topic_id: addon.kubejs-oritech.oritech-impact-andesite
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-impact-andesite.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Let a particle cross andesite without using momentum.

```javascript
// Let a particle cross andesite without using momentum.
// ID, impact handler.
OritechEvents.particleImpact('minecraft:andesite', event => {
	console.info('Impact on andesite')
	// Return this impact result to the accelerator.
	event.passThrough()
})
```

## What it does

The result used zero momentum and retained the item and particle. A powered accelerator fired an apple through a ring, a motor and a sensor. The impact on andesite triggered this handler. The accelerator still recorded the apple as its active item after impact.
