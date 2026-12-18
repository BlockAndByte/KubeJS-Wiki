---
title: Find equipped items and change armor
topic_id: addon.kubejs-curios.equipment
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Checked with KubeJSCurios 2.0.0 and KubeJS 26.1.2-8.0.9.

## Read and clear equipment

Read a slot with `player.curios().getEquippedStack`. Passing `Item.empty` to `player.setEquippedCurio` cleared the equipped item on the server.

## Look up a newly equipped item

If you need the new stack in the same tick, use a predicate such as `player.curios().findWhere(stack => stack.id == 'minecraft:emerald')`. In the server test this found the emerald immediately.

After an empty lookup and an equipment change in the same tick, `isEquippedItem` and `findFirstByItem` still reported the old result. Both found the emerald when checked three ticks later. The earliest tick when they refresh was not measured.

## Remove slot modifiers

Adding one transient and one permanent modifier produced two entries. Removing the transient modifier left one. Calling `clearSlotModifiers()` removed the remaining modifier as well.

## Change armor while equipped

An emerald with an armor modifier of 4 raised the test cow’s armor from 0 to 4. A diamond’s capability added an armor modifier and then removed it with `removeAttribute`. Swapping to that diamond returned armor to 0. Unequipping it left armor at 0.
