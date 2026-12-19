---
title: "Protect one entity from an explosion"
topic_id: core.server.explosion-exclude-entity
kind: reference
folders:
  - server_scripts
---

Use `event.affectedEntities` to find the entity and `event.removeAffectedEntity(entity)` to exclude it. The pig retained all 10 health points while a nearby block broke.
