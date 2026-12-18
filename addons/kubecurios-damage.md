---
layout: wiki
title: "Adjust damage while wearing a ring"
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

This KubeCurios example uses an existing ring slot that accepts the new item.

```javascript
// Register a new item during startup
StartupEvents.registry('item', event => {
	// Adjust damage while wearing a ring
	event.create('kubejs:combat_ring', 'kubecurios:curio')
		.slot('ring')
		.outgoingDamagePercent(25)
		.incomingDamagePercent(-50)
		.incomingDamageTypePercent('minecraft:fall', -50)
})
```

## What it does

A four-point outgoing hit deals five points. A four-point incoming hit deals two. The fall reduction halves the remaining two points again, leaving one point of fall damage.
