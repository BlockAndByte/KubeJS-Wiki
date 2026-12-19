---
title: Check whether a ring is equipped
topic_id: addon.kubecurios.check-whether-a-ring-is-equipped
kind: reference
addon_id: kubecurios
folders:
  - server_scripts
section: Addons
---

[Configure the ring slot](assign-and-validate-the-ring-slot.md) first. Call `CuriosUtils.isEquipped(player, 'ring')` with the configured slot name. With a simulated player, the helper returned `false` for an empty slot, `true` with the ring equipped and `false` after clearing it.
