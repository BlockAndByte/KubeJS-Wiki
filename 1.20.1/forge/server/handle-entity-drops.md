---
title: "Handle entity drops"
topic_id: core.server.handle-entity-drops
kind: reference
folders:
  - server_scripts
---

The lethal hit on a pig triggered `EntityEvents.death` followed by the Forge `EntityEvents.drops` callback. Both exposed `minecraft:pig` through `event.entity.type`.
