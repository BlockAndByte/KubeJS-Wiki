---
title: "Configure a crossbow charge time"
topic_id: addon.rangedjs.configure-a-crossbow-charge-time
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.rangedjs.configure-a-crossbow-charge-time.example1
---

Requires [RangedJS 1.3.1-neoforge-1.21.1](overview.md).

Save this in `kubejs/startup_scripts/rangedjs_configure-a-crossbow-charge-time.js`. Restart Minecraft.

## Syntax

`event.create(id, type).config(callback).crossbow(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:practice_crossbow'` | Registry name for the new entry. |
| `type` | `'crossbow'` | Selects the builder type. |
| `config.callback` | `properties => { … }` | Configures the weapon’s properties. |
| `crossbow.callback` | `properties => { … }` | Configures the crossbow’s behavior. |

`settings.fullChargeTick(ticks, factor)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `40` | Base time in ticks to charge the weapon without enchantments. |
| `factor` | `3` | Quick Charge factor supplied to the builder. The enchanted charge time was not measured. |

Requires **KubeJS 2101.7.2-build.368**. `config(callback)` and `crossbow(callback)` expose the same properties. `fullChargeTick(ticks, factor)` sets the base charge time and Quick Charge factor.

## Example

```javascript
// Register a crossbow with custom charge and projectile settings.
StartupEvents.registry('item', event => {
	// Supply the item ID and the RangedJS crossbow builder.
	event.create('kubejs:practice_crossbow', 'crossbow')
		.config(properties => {
			properties.modifyCrossbow(settings => {
				// Set the charge time in ticks and the Quick Charge factor.
				settings.fullChargeTick(40, 3)
			})
		})
		.crossbow(properties => {
			properties.modifyCrossbow(settings => {
				settings.arrowDamage(5)
				settings.arrowSpeed(1.25)
				// Keep the settings available for inspection.
				global.crossbowStats = settings
			})
		})
})
```

## What it does

The unenchanted crossbow reported a charge duration of 40 ticks. The Quick Charge effect, damage and projectile speed were not measured.
