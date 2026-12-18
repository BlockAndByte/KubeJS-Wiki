---
title: Return custom sync data
topic_id: addon.kubejs-curios.sync
kind: reference
limitation: The check called both callbacks directly. It did not measure automatic delivery over the network.
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - startup_scripts
section: Addons
---

Checked with KubeJSCurios 2.0.0 and KubeJS 26.1.2-8.0.9.

Return a compound tag from `writeSyncData`. Create it with `NBT.compoundTag()`, then use `putInt` to store an integer. In the direct callback check, `readSyncData` read back 42. Returning a plain JavaScript object instead caused a type conversion error.
