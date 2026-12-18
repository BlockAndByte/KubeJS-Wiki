---
layout: wiki
title: "Let a particle pass through andesite"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Let a particle cross andesite without using momentum.

```javascript
// Let a particle cross andesite without using momentum.
OritechEvents.particleImpact('minecraft:andesite', event => {
	console.info('Impact on andesite')
	// Return this impact result to the accelerator.
	event.passThrough()
})
```

## What it does

The result used zero momentum and retained the item and particle. A powered accelerator fired an apple through a ring, a motor and a sensor. The impact on andesite triggered this handler. The accelerator still recorded the apple as its active item after impact.
