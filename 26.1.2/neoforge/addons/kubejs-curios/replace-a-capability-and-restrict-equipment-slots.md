---
title: Replace a capability and restrict equipment slots
topic_id: addon.kubejs-curios.replace-a-capability-and-restrict-equipment-slots
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - startup_scripts
  - server_scripts
section: Addons
---

Use `setCurioCapability` to replace an earlier capability. After replacement, only the current use and break handlers ran. For changes that need the old behavior, see [how to wrap the capability](kubejs-curios-items.md#customize-an-existing-item).

When several slots accept an item, restrict both `canEquip` and `canEquipFromUse` to the intended slot. In survival, using an emerald with both checks restricted to one slot emptied the hand, equipped the emerald and ran `onEquipFromUse` on the server.
