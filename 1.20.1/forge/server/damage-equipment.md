---
title: "Damage equipped armor"
topic_id: core.server.damage-equipment
kind: reference
folders:
  - server_scripts
---

Calling `damageEquipment('head')` and then `damageEquipment('head', 2)` took three durability from an iron helmet. A third argument can handle breakage. The break callback ran once and the head slot was empty afterward.
