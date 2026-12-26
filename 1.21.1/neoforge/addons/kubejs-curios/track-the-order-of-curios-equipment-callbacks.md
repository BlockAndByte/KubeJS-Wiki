---
title: "Track the order of Curios equipment callbacks"
topic_id: addon.kubejs-curios.track-the-order-of-curios-equipment-callbacks
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-curios.track-the-order-of-curios-equipment-callbacks.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-curios_track-the-order-of-curios-equipment-callbacks.js`. Restart Minecraft.

## Syntax

`CuriosJSCapabilityBuilder.create().curioTick(callback).onEquip(callback).onUnequip(callback).clearCurioTick().clearOnEquip().clearOnUnequip().curioTick(callback).afterTick(callback).onEquip(callback).afterEquip(callback).onUnequip(callback).afterUnequip(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `curioTick.callback` | `() => { … }` | Runs each tick while the accessory is equipped. |
| `onEquip.callback` | `() => { … }` | Handles the item being equipped. |
| `onUnequip.callback` | `() => { … }` | Handles the item being removed from its slot. |
| `curioTick.callback (2)` | `() => { … }` | Runs each tick while the accessory is equipped. |
| `afterTick.callback` | `() => { … }` | Runs after the equipped item’s tick. |
| `onEquip.callback (2)` | `() => { … }` | Handles the item being equipped. |
| `afterEquip.callback` | `() => { … }` | Runs after the item is equipped. |
| `onUnequip.callback (2)` | `() => { … }` | Handles the item being removed from its slot. |
| `afterUnequip.callback` | `() => { … }` | Runs after the item is unequipped. |

`onEquip` and `afterEquip` run when the item is equipped. `onUnequip` and `afterUnequip` cover removal. This example assumes a ring slot and the emerald in the `curios:ring` tag.

## Example

```javascript
// Track an emerald while a player wears it in a Curios slot.
global.wearLog = { ticks: 0, after: 0, order: '', removed: 0 }

// Attach equipment callbacks during startup.
ItemEvents.modification(event => {
	// Select the emerald and configure its equipment behavior.
	event.modify('minecraft:emerald', item => {
		// Start with callbacks that will be cleared before registration.
		const rules = CuriosJSCapabilityBuilder.create()
			.curioTick(() => global.wearLog.removed++)
			.onEquip(() => global.wearLog.removed++)
			.onUnequip(() => global.wearLog.removed++)
			.clearCurioTick()
			.clearOnEquip()
			.clearOnUnequip()
			.curioTick(() => global.wearLog.ticks++)
			.afterTick(() => global.wearLog.after++)
			.onEquip(() => global.wearLog.order += 'E')
			.afterEquip(() => global.wearLog.order += '+')
			.onUnequip(() => global.wearLog.order += 'U')
			.afterUnequip(() => global.wearLog.order += '-')
		item.setCurioCapability(rules)
	})
})
```

## What it does

The two equip callbacks followed by the two removal callbacks produced `E+U-`. Each tick had an after-tick callback. The cleared callbacks never ran. The counters are shared for this test.
