---
layout: wiki
title: "Grant resistance when hurt"
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

This KubeCurios example uses an existing ring slot that accepts the new item.

```javascript
// Register a new item during startup
StartupEvents.registry('item', event => {
	// Grant resistance when hurt
	event.create('kubejs:ring_five', 'kubecurios:curio')
		.slot('ring')
		.resistanceOnHurt(60, 16)
})
```

## What it does

A hit grants the wearer Resistance for 60 ticks. The second argument sets a separate 16-tick cooldown for the trigger.
