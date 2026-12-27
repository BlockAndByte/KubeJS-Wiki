---
title: Adjust damage while wearing a ring
topic_id: addon.kubecurios.kubecurios-damage
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.kubecurios-damage.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

This KubeCurios example uses an existing ring slot that accepts the new item.

> KubeCurios 1.4.1 requires KubeJS 8.0.8 and Curios 15.0.0. NeoForge refused to load it with KubeJS 8.0.9 and Curios 15.0.1. See [KubeCurios dependencies](kubecurios.md#dependencies).

## Syntax

`event.create(id, type).slot(slot).outgoingDamagePercent(outgoingDamagePercent).incomingDamagePercent(incomingDamagePercent).incomingDamageTypePercent(type, percent)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:combat_ring'` | Registry name for the new entry. |
| `create.type` | `'kubecurios:curio'` | Selects the builder type. |
| `slot` | `'ring'` | Slot to which this rule applies. |
| `outgoingDamagePercent` | `25` | Percentage adjustment to damage dealt. |
| `incomingDamagePercent` | `-50` | Percentage adjustment to damage received. |
| `incomingDamageTypePercent.type` | `'minecraft:fall'` | Damage type affected by the percentage adjustment. |
| `percent` | `-50` | Percentage adjustment to damage received from the selected type. |

`.incomingDamageTypePercent(type, percent)` applies the extra fall damage reduction after the general reduction.

## Example

```javascript
// Register a new item during startup
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Adjust damage while wearing a ring
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:combat_ring', 'kubecurios:curio')
		.slot('ring')
		.outgoingDamagePercent(25)
		.incomingDamagePercent(-50)
		// Type or tag, percent.
		.incomingDamageTypePercent('minecraft:fall', -50)
})
```

## What it does

A four-point outgoing hit deals five points. A four-point incoming hit deals two. The fall reduction halves the remaining two points again, leaving one point of fall damage. With hunger low enough to stop regeneration, player health went from 20 to 18 after generic damage and then to 17 after fall damage.

## Death protection in KubeCurios 1.4.1

Return `CurioEffects.preventDeath(7)` from `onFatalDamage` to restore seven **health points**. The optional success callback ran after protection succeeded. Use `.fatalDamagePriority(8)` to give the item precedence over a priority-zero backup.

The first lethal hit restored seven health. The handler called `ctx.setFatalDamageCooldown(180)`, overriding the configured 300 ticks. A second lethal hit during that cooldown triggered the backup and restored four health. All three copies of the first item shared its cooldown, even with `distinctBySlot()`.

Inside the fatal damage decision, writing stack data, consuming the item and replacing it all returned `false`. The cooldown override succeeded.

For a known item ID, `CuriosUtils.setFatalDamageCooldown(player, id, 75)` set 75 ticks. `CuriosUtils.fatalDamageCooldownRemaining(player, id)` confirmed that value. `CuriosUtils.resetFatalDamageCooldown(player, id)` brought it back to zero.

With `.hostileDetectionRangePercent(-25)`, the visibility multiplier fell from 1 to 0.75 for a zombie and stayed at 1 for a cow. The multiplier does not specify a distance in blocks.
