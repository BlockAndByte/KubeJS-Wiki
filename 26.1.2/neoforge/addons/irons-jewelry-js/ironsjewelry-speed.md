---
title: Cap a jewelry effect
topic_id: addon.irons-jewelry-js.ironsjewelry-speed
kind: guide
addon_id: irons-jewelry-js
folders:
  - server_scripts
examples:
  - addon.irons-jewelry-js.ironsjewelry-speed.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Save this script before opening the world. Look in the exported folder under kubejs for the generated material JSON.

## Syntax

`action.applyEffect(effect, durationBase, durationScalar, amplifierBase, amplifierScalar, maximumAmplifier).targetSelf()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `effect` | `'minecraft:speed'` | Effect to apply. |
| `durationBase` | `60` | Starting duration before scaling. |
| `durationScalar` | `2` | Scale factor applied to the effect duration. |
| `amplifierBase` | `1` | Starting strength before scaling. |
| `amplifierScalar` | `0.5` | Scale factor applied to the effect strength. |
| `maximumAmplifier` | `3` | Upper limit on the effect strength. |

`action.applyEffect(effect, durationBase, durationScalar, amplifierBase, amplifierScalar, maximumAmplifier)` sets the duration and amplifier independently. Finish with `.targetSelf()` to select the wearer.

## Example

```javascript
// Define a material and export its data for inspection.
IronsJewelryEvents.serverData(event => {
	// Write the generated JSON to the local export folder.
	event.exportGeneratedJson(true)
	// Set the ingredient and attach its action.
	// ID, configurator.
	event.material('kubejs:example_speed', material => {
		material.item('minecraft:sugar').quality(1).metal().color(0xaaaaaa)
		material.action(action => {
			// Effect ID, duration base, duration scalar, amp base, amp scalar, max amp.
			action.applyEffect('minecraft:speed', 60, 2, 1, 0.5, 3).targetSelf()
			console.info('Defined example_speed')
		})
	})
})
```

## What it does

The speed effect targets the wearer. Its duration has a base of 60 and a scalar of 2. The amplifier starts at 1 with a scalar of 0.5 and a maximum of 3.
