---
title: Set capacitor values
topic_id: addon.kubejs-enderio.enderio-capacitor
kind: guide
addon_id: kubejs-enderio
folders:
  - startup_scripts
examples:
  - addon.kubejs-enderio.enderio-capacitor.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Restart Minecraft after saving this item registration.

```javascript
// Register a custom Ender IO capacitor.
StartupEvents.registry('item', event => {
	// Set the base value and override energy capacity.
	event.create('kubejs:sample_capacitor', 'enderio:capacitor')
		.displayName('Example Capacitor')
		.baseValue(2)
		.modifierValue(CapacitorModifier.ENERGY_CAPACITY, 3)
})
```

## What it does

The item stores a base value of 2 and an energy capacity modifier of 3. These values describe the capacitor. Machine performance was not measured.
