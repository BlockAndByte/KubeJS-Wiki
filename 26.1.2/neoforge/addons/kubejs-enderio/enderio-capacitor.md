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

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Restart Minecraft after saving this item registration.

## Syntax

`modifierValue(modifier, value)` Set the energy capacity modifier separately from the capacitor’s base value.

## Example

```javascript
// Register a custom Ender IO capacitor.
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Set the base value and override energy capacity.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:sample_capacitor', 'enderio:capacitor')
		.displayName('Example Capacitor')
		.baseValue(2)
		// Modifier, value.
		.modifierValue(CapacitorModifier.ENERGY_CAPACITY, 3)
})
```

## What it does

The item stores a base value of 2 and an energy capacity modifier of 3. These values describe the capacitor. Machine performance was not measured.
