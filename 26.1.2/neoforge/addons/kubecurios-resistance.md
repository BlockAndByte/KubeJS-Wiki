---
title: Grant resistance when hurt
topic_id: addon.kubecurios.kubecurios-resistance
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.kubecurios-resistance.example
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
