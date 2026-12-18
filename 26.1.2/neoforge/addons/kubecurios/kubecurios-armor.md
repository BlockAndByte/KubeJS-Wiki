---
title: Add armor and toughness to a ring
topic_id: addon.kubecurios.kubecurios-armor
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.kubecurios-armor.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

This KubeCurios example uses an existing ring slot that accepts the new item.

```javascript
// Register a new item during startup
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Add armor and toughness to a ring
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:guard_ring', 'kubecurios:curio')
		.slot('ring')
		.armor(4)
		.armorToughness(1.5)
})
```

## What it does

The ring provides four armor points and 1.5 armor toughness as additive modifiers.
