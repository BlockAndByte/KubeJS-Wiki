---
title: Look up a newly equipped item
topic_id: addon.kubejs-curios.look-up-a-newly-equipped-item
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

For an immediate lookup, use `player.curios().findWhere(stack => stack.id == 'minecraft:emerald')`. This found the emerald on the same server tick.

If you checked an empty slot just before equipping the item, `isEquippedItem` and `findFirstByItem` can still return the earlier result. Both found the emerald three ticks later. The exact refresh time is unknown.
