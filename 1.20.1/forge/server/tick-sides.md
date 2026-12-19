---
title: "Choose between player and level ticks"
topic_id: core.server.tick-sides
kind: reference
folders:
  - server_scripts
---

`PlayerEvents.tick` reached both server and client listeners. `LevelEvents.tick` reached the server listener only in the same integrated session. Use `ClientEvents.tick` to run work on the client each tick.
