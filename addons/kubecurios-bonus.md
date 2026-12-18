---
layout: wiki
title: "Increase outgoing damage"
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

This KubeCurios example uses an existing ring slot that accepts the new item.

```javascript
// Register a new item during startup
StartupEvents.registry('item', event => {
	// Increase outgoing damage
	event.create('kubejs:power_ring', 'kubecurios:curio')
		.slot('ring')
		.damageBonusPercent(50)
})
```

## What it does

The ring increases outgoing damage by 50 percent. A hit that normally deals four points of damage deals six.
