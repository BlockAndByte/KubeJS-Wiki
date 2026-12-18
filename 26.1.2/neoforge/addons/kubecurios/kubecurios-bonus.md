---
title: Increase outgoing damage
topic_id: addon.kubecurios.kubecurios-bonus
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.kubecurios-bonus.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

This KubeCurios example uses an existing ring slot that accepts the new item.

```javascript
// Register a new item during startup
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Increase outgoing damage
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:power_ring', 'kubecurios:curio')
		.slot('ring')
		.damageBonusPercent(50)
})
```

## What it does

The ring increases outgoing damage by 50 percent. A hit that normally deals four points of damage deals six.
