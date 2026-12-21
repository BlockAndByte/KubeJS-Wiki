---
title: "Add an extra entity drop"
topic_id: core.server.extra-entity-drop
kind: reference
folders:
  - server_scripts
---

In `EntityEvents.drops`, `event.addDrop('minecraft:stick')` added a stick to the drop list. The second form, `event.addDrop('minecraft:diamond', 1)`, supplied the item and a drop chance of 1. Both calls returned item entities.
