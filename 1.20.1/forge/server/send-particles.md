---
title: "Send particles from the server"
topic_id: core.server.send-particles
kind: reference
folders:
  - server_scripts
---

The server sent 17 flames near a player. The client particle count rose from zero to 17 and returned to zero. In `level.spawnParticles`, pass the particle ID, the override flag, three position coordinates, three spread values, the count and speed. The check used zero spread and speed.
