---
title: "Configure a capacitor"
topic_id: addon.kubejs-enderio.configure-a-capacitor
kind: guide
addon_id: kubejs-enderio
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-enderio.configure-a-capacitor.example1
---

Requires [KubeJS Ender IO 1.21.1-0.14.0+neoforge](overview.md).

Save this in `kubejs/startup_scripts/kubejs-enderio_configure-a-capacitor.js`. Restart Minecraft.

## Syntax

`baseValue(value)` sets the base level. `modifierValue(modifier, value)` assigns an override. `hideFromCreativeTab()` opts out of the default creative listing.

## Example

```javascript
// Register a capacitor with a separate energy capacity setting.
StartupEvents.registry('item', event => {
	// Supply the new item ID and the Ender IO capacitor builder type.
	event.create('kubejs:sample_capacitor', 'enderio:capacitor')
		.baseValue(2)
		// Set the energy capacity modifier to three.
		.modifierValue(CapacitorModifier.ENERGY_CAPACITY, 3)
		.hideFromCreativeTab()
})
```

## What it does

The capacitor stored a base of 2 and a single energy capacity modifier of 3. Its creative listing flag was off. A second capacitor without the hide call kept the flag on.
