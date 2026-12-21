---
title: Handle equip and unequip callbacks
topic_id: addon.kubecurios.handle-equip-and-unequip-callbacks
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.handle-equip-and-unequip-callbacks.example
section: Addons
---

Put this ring registration in `kubejs/startup_scripts/`. Keep the slot configuration in the [ring slot script](assign-and-validate-the-ring-slot.md).

## Syntax

`.onEquip(callback)` and `.onUnequip(callback)` pass a context. Both callbacks add a tag to the wearer. Neither removes the other tag.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tagged_ring with the settings below.
	event
		// ID, builder type.
		.create('kubejs:tagged_ring', 'kubecurios:curio')
		.slot('ring')
		.onEquip(ctx => ctx.entity().addTag('ring_equipped'))
		.onUnequip(ctx => ctx.entity().addTag('ring_unequipped'))
})
```

## What it does

Use the [ring slot setup](assign-and-validate-the-ring-slot.md). Calling the Curios callbacks directly on a headless server set both player tags. This only verifies direct calls.
