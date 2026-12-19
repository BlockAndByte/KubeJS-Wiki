---
title: "Handle a level loading"
topic_id: core.server.level-load
kind: reference
folders:
  - server_scripts
---

Filter `LevelEvents.loaded` by `minecraft:overworld`. Compare `event.level` with the saved level before repeating setup.

## Issues

The callback ran twice for the same overworld on one dedicated server startup. A script that gives rewards or creates entities on every call can apply those actions twice.
