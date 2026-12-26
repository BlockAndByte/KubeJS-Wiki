---
title: Set a healing target
topic_id: addon.irons-jewelry-js.ironsjewelry-healing
kind: guide
addon_id: irons-jewelry-js
folders:
  - server_scripts
examples:
  - addon.irons-jewelry-js.ironsjewelry-healing.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Save this script before opening the world. Look in the exported folder under kubejs for the generated material JSON.

## Syntax

`action.heal(base, scalar).targetOther()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `base` | `4` | Starting amount before the action is scaled. |
| `scalar` | `0.5` | Factor used to scale the action’s amount. |

`action.heal(base, scalar)` configures the healing action. Call `.targetOther()` last to select the other entity.

## Example

```javascript
// Define a material and export its data for inspection.
IronsJewelryEvents.serverData(event => {
	// Write the generated JSON to the local export folder.
	event.exportGeneratedJson(true)
	// Set the ingredient and attach its action.
	// ID, configurator.
	event.material('kubejs:example_healing', material => {
		material.item('minecraft:iron_ingot').quality(1).metal().color(0xaaaaaa)
		material.action(action => {
			// Base amount, scalar amount.
			action.heal(4, 0.5).targetOther()
			console.info('Defined example_healing')
		})
	})
})
```

## What it does

Calling `targetOther()` after `heal()` sets `targetSelf` to false. Reversing the order selects the wearer because `heal()` resets the target.
