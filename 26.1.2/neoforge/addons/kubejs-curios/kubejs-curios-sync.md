---
title: Return custom sync data
topic_id: addon.kubejs-curios.sync
kind: reference
limitation: Two players on separate clients shared one local server. The item used a dedicated slot.
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - startup_scripts
section: Addons
---

Checked with KubeJSCurios 2.0.0 and KubeJS 26.1.2-8.0.9.

Return a compound tag from `writeSyncData`. Create it with `NBT.compoundTag()`, then use `putInt` to store an integer. Returning a plain JavaScript object instead caused a type conversion error.

## What it does

When the first player equipped an emerald, the server wrote 42 to the tag. Both the wearer’s client and a second player’s client received 42 through `readSyncData`. The second player saw the emerald on the wearer while their own slot stayed empty. Clearing the wearer’s slot also cleared it on the second client.

See [how to restrict an item to a slot](replace-a-capability-and-restrict-equipment-slots.md).
