---
title: "List event names in a group"
topic_id: core.server.list-event-names
kind: reference
folders:
  - server_scripts
---

`Object.keys(ServerEvents).sort()` returned 19 names. The same approach listed the block, item, entity, level, player, network and world generation events. A name can appear in this list even when the event requires a different script folder.
