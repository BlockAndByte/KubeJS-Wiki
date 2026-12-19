---
title: "Distinguish spawn checks from spawned entities"
topic_id: core.server.spawn-check-sides
kind: reference
folders:
  - server_scripts
---

A pig passed a Forge spawn finalization check using the natural spawn type and was added to the world. `EntityEvents.checkSpawn` fired only on the server. `EntityEvents.spawned` ran once on each side. This test used an explicit spawn check.
