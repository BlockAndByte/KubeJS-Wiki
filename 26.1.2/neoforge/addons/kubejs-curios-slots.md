---
title: Create and reload player slots
topic_id: addon.kubejs-curios.slots
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Checked with KubeJSCurios 2.0.0 and KubeJS 26.1.2-8.0.9.

## Create a player slot

Use `addCurioSlot` in `ServerEvents.generateData('after_mods', …)` to define a slot. In the same event, use `addCurioEntity` with `player()` and `slots` to assign it to players. Use `addCurioTag` in the item tag event to allow the item.

With Curios API 15.0.1, the new slot accepted a tagged item with a Curio capability and rejected an untagged stick. Changing the size from one to two and reloading changed the server slot count to two.

## Reload with a connected player

With Curios API 15.0.1 in an integrated world, both client and server reported the new slot definition size after a reload from one to two and again after restoring it to one. An emerald in a separate slot stayed equipped throughout. Replacing it with a diamond and clearing that slot both synchronized to the connected client.
