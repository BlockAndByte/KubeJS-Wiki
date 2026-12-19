---
title: "Track a dropped item through pickup"
topic_id: core.server.item-entity-identity
kind: reference
folders:
  - server_scripts
---

Use `event.itemEntity.uuid` to identify the entity in the world. The diamond kept the same UUID through the drop, pickup permission check and successful pickup. Use `event.item` for the stack itself.
