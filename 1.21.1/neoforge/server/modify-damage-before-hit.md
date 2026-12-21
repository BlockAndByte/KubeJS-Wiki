---
title: "Change damage before a hit"
topic_id: core.server.modify-damage-before-hit
kind: reference
folders:
  - server_scripts
---

In `EntityEvents.beforeHurt`, `event.setDamage(3)` changed a hit on a pig from 2 damage to 3. The matching `EntityEvents.afterHurt` callback reported 3. The generic damage source had no player.
