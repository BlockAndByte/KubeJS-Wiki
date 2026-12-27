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

Tested with [RangedJS 1.3.2+1.21.1](overview.md).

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
| `factor` | `3` | Quick Charge factor supplied to the builder. Quick Charge III increased the observed loading time with this setting. |

Tested with **KubeJS 2101.7.2-build.381**. `config(callback)` and `crossbow(callback)` expose the same properties. `fullChargeTick(ticks, factor)` sets the base charge time and Quick Charge factor.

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

### Example with optional settings

Use `settings.fullChargeTick(40)` to specify only the base charge time. The one-argument version also loaded and fired an arrow without Quick Charge. Keep the two-argument version when testing the factor separately.

## What it does

The unenchanted crossbow reported a charge duration of 40 ticks. The fired arrow reported base damage 5 and forward velocity about 1.24 blocks per tick. Base damage is a projectile property. The final damage depends on the impact.

## Quick Charge III

With `fullChargeTick(40, 3)`, two tests showed an unusually long charge. After about 495 ticks the crossbow still had no loaded arrow. After about 535 ticks it held one arrow and fired normally. The same behavior occurred with the vanilla crossbow modification omitted.
