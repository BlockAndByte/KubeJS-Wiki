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

> KubeCurios 1.4.1 requires KubeJS 8.0.8 and Curios 15.0.0. NeoForge refused to load it with KubeJS 8.0.9 and Curios 15.0.1. See [KubeCurios dependencies](kubecurios.md#dependencies).

## Syntax

`event.create(id, type).slot(slot).onEquip(callback).onUnequip(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:tagged_ring'` | Registry name for the new entry. |
| `type` | `'kubecurios:curio'` | Selects the builder type. |
| `slot` | `'ring'` | Slot to which this rule applies. |
| `onEquip.callback` | `ctx => { … }` | Handles the item being equipped. |
| `onUnequip.callback` | `ctx => { … }` | Handles the item being removed from its slot. |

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

Use the [ring slot setup](assign-and-validate-the-ring-slot.md). Equipping `kubejs:tagged_ring` with `/curios replace ring 0 @s with kubejs:tagged_ring` added `ring_equipped`. Replacing it with another ring added `ring_unequipped` and left the first tag in place.
