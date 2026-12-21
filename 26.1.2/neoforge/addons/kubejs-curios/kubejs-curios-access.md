---
title: Find equipped items on a living entity
topic_id: addon.kubejs-curios.access
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Call `entity.curios()` on the server. A cow with one custom slot had one visible slot and one total slot. After equipping an emerald, both the item lookup and the slot lookup found one stack.

| Goal | Use on the returned object |
| --- | --- |
| Check slot registration | `registeredSlotTypes` lists the registered types. Check `entitySlotTypes` for those assigned to this entity. A missing ID gave an empty result from `findRegisteredSlotType`. |
| Locate the inventory | Check `hasInventory()` or use `findInventory()` before relying on `requireInventory()`. |
| Inspect a slot | Use `slotHandlers` or `findSlotHandler` with the slot ID. Compare `totalSlotCount` with `visibleSlotCount`. |
| Find equipment | Pass an item to `findByItem` or a slot name to `findInSlots`. |
| Match a condition | Use `isEquippedWhere` for a yes-or-no answer or `findFirstWhere` for the first match. |
| Inspect size modifiers | The permanent and transient additions produced two entries in `allSlotModifiers`. Removing the transient addition left one. |

For same-tick checks, see [Look up a newly equipped item](look-up-a-newly-equipped-item.md).

## Older scripts

The older `entity.findCurios` call can be ambiguous. An explicit method key such as `findCurios(net.minecraft.world.item.Item)` selected the item overload. For new scripts, the separate item and predicate methods above avoid that ambiguity.
