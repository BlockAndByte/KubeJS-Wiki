---
title: Read or clear a KubeJSCurios equipment slot
check_scope: Server slot lookup
topic_id: addon.kubejs-curios.equipment
kind: guide
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
examples:
  - addon.kubejs-curios.equipment.example
---

First [create the gem slot](kubejs-curios-slots.md) with KubeJSCurios 2.0.0. Equip the emerald and run `/checkgem` as a player.

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

```javascript
// Register /checkgem and handle each invocation.
ServerEvents.basicCommand('checkgem', event => {
	if (!event.player) return
	// Read the gem slot at index zero.
	const gem = event.player.curios().getEquippedStack('gem', 0)
	// Write the equipped item ID to the server log.
	console.info('Gem slot: ' + gem.id)
})
```

## What it does

The command writes `Gem slot: minecraft:emerald` to the server log. It leaves the item equipped.

## Read and clear equipment

Read a slot with `player.curios().getEquippedStack`. Passing `Item.empty` to `player.setEquippedCurio` cleared the equipped item on the server.

## Look up a newly equipped item

For an immediate lookup, use `player.curios().findWhere(stack => stack.id == 'minecraft:emerald')`. This found the emerald on the same server tick.

If you checked an empty slot just before equipping the item, `isEquippedItem` and `findFirstByItem` can still return the earlier result. Both found the emerald three ticks later. The exact refresh time is unknown.

## Remove slot modifiers

Remove a specific modifier to leave the others in place. With one transient and one permanent modifier, removing the transient one left the permanent one active. Use `clearSlotModifiers()` to remove both kinds.

## Change armor while equipped

Use the [emerald armor bonus](kubejs-curios-items.md) to grant four armor points while equipped. To cancel a bonus on a different item, use `removeAttribute` on that item’s capability.

On a cow with a compatible slot, armor rose from 0 to 4 with the emerald. Swapping to a diamond whose bonus had been removed returned armor to 0. Unequipping the diamond left it at 0.
