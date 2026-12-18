---
layout: wiki
title: "Set a particle momentum cost"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Set a cost of one momentum at diorite.

```javascript
// Set a cost of one momentum at diorite.
OritechEvents.particleImpact('minecraft:diorite', event => {
	console.info('Impact on diorite')
	// Return this impact result to the accelerator.
	event.handle(1)
})
```

## What it does

The one-argument form left both consumption flags off. A powered accelerator fired an apple through a ring, a motor and a sensor. The impact on diorite triggered this handler. The accelerator still recorded the apple as its active item after impact.
