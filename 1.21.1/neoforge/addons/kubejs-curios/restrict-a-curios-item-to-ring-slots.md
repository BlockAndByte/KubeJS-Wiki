---
title: "Restrict a Curios item to ring slots"
topic_id: addon.kubejs-curios.restrict-a-curios-item-to-ring-slots
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-curios.restrict-a-curios-item-to-ring-slots.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-curios_restrict-a-curios-item-to-ring-slots.js`. Restart Minecraft.

## Syntax

`CurioCapability.create()` starts a capability definition. This example requires a player ring slot and a diamond in the `curios:ring` item tag. `canEquip(predicate)` checks the slot context and stack.

## Example

```javascript
// Give a diamond a Curios capability.
ItemEvents.modification(event => {
	// Supply the item ID and a callback that changes its behavior.
	event.modify('minecraft:diamond', item => {
		// Define the item's equipment rules.
		const rules = CurioCapability.create()
			.hasCurioCapability(stack => stack.id == 'minecraft:diamond')
			// Supply a slot context and the stack being checked.
			.canEquip((slot, stack) => slot.identifier() == 'ring')
			.canUnequip(() => true)
			.canEquipFromUse(() => true)
			.makesPiglinsNeutral(() => true)
			.canWalkOnPowderedSnow(() => true)
			.canSync(() => true)
		item.setCurioCapability(rules)
	})
})
```

## What it does

The capability accepted the ring context and rejected the head context. The test also added the diamond to the `curios:ring` item tag. The checks confirmed the rule values, without simulating piglin AI or movement on snow.
