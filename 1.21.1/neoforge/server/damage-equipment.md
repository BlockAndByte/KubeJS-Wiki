---
title: "Damage equipment in a specific slot"
topic_id: core.server.damage-equipment
kind: reference
folders:
  - server_scripts
---

Call `damageEquipment` on a living entity. The check used a zombie wearing an iron helmet.

| Arguments in order | What happened |
| --- | --- |
| `'head'` | The helmet lost one durability point. |
| `'head', 5` | The helmet lost five durability points. |
| `'head', 2000, onBroken` | The helmet broke, the slot emptied and the callback ran once. |

The callback stayed silent when the helmet took two points of damage and survived.
