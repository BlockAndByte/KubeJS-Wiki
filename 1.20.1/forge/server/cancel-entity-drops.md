---
title: "Cancel all drops for an entity"
topic_id: core.server.cancel-entity-drops
kind: reference
folders:
  - server_scripts
---

Canceling `EntityEvents.drops` for a pig suppressed even the diamond hoe added to its drop list earlier in the callback. The control with the same list and no cancellation spawned exactly one hoe.
