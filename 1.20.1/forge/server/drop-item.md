---
title: "Detect a dropped item"
topic_id: core.server.drop-item
kind: reference
folders:
  - server_scripts
---

Listen for `ItemEvents.dropped` with `minecraft:diamond` as the filter. Dropping the only diamond left the inventory empty and reported the diamond through `event.item.id`.
