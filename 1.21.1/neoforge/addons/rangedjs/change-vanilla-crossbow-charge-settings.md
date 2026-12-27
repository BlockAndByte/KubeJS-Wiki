---
title: "Change vanilla crossbow charge settings"
topic_id: addon.rangedjs.change-vanilla-crossbow-charge-settings
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.rangedjs.change-vanilla-crossbow-charge-settings.example1
---

Tested with [RangedJS 1.3.2+1.21.1](overview.md).

Save this in `kubejs/server_scripts/rangedjs_change-vanilla-crossbow-charge-settings.js`. Restart Minecraft.

## Syntax

`crossbow.crossbow(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `properties => { … }` | Configures the crossbow’s behavior. |

`settings.fullChargeTick(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `40` | Base time in ticks to charge the weapon without enchantments. |

`crossbow(callback)` exposes the existing item’s properties. `fullChargeTick(ticks)` sets the base charge time.

## Example

```javascript
// Change the charge settings of the existing crossbow.
ServerEvents.loaded(event => {
	// Get the vanilla item shared by crossbow stacks.
	const crossbow = Item.of('minecraft:crossbow').item
	crossbow.crossbow(properties => {
		properties.modifyCrossbow(settings => {
			// Set the base charge time in ticks.
			settings.fullChargeTick(40)
			console.info('Applied crossbow settings')
		})
	})
})
```

## What it does

RangedJS 1.3.2 and KubeJS build 381 registered both a bow and a crossbow in the same test. The earlier startup failure below concerns RangedJS 1.3.1.

Both `fullChargeTick(ticks)` and `fullChargeTick(ticks, factor)` return the settings object for chaining. The second argument specifies the Quick Charge factor.

The unenchanted crossbow reported 40 ticks. With Quick Charge I it reported 35 ticks.

## Issues

> The two-argument form with 40 ticks and a Quick Charge factor of four returned 701 ticks with Quick Charge I. Use the one-argument form shown here.

> This build truncated charge times to whole seconds. Settings of 30 and 39 ticks both produced 20 ticks. Settings of 40 and 41 both produced 40. Use multiples of 20.

> Registering a new bow with RangedJS 1.3.1 and KubeJS build 381 stopped startup with a missing `UseAnim anim` field. The example changes an existing item.
