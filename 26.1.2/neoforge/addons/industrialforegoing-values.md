---
title: Set explicit machine addon values
topic_id: addon.kubejs-industrial-foregoing-neoforge.industrialforegoing-values
kind: guide
addon_id: kubejs-industrial-foregoing-neoforge
folders:
  - startup_scripts
examples:
  - addon.kubejs-industrial-foregoing-neoforge.industrialforegoing-values.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Use the value setters when you already know the required multipliers.

```javascript
// Register a second addon with explicit values.
StartupEvents.registry('item', event => {
	// Assign the speed, efficiency, processing and range values.
	event.create('kubejs:direct_addon', 'industrialforegoing:addon')
		.speed(3)
		.efficiency(0.8)
		.processing(4)
		.range(5)
})
```

## What it does

The stored values matched speed tier 2, efficiency tier 2, processing tier 3 and range tier 5.
