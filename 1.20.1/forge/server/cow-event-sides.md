---
title: "Follow a cow on the client and server"
topic_id: core.server.cow-event-sides
kind: reference
folders:
  - server_scripts
---

The same cow triggered `EntityEvents.spawned`, `hurt` and `death` on both sides. After one point of damage each side saw nine health points. A later lethal hit triggered one death on each side. Only the server received `EntityEvents.drops`.
