---
title: "Synchronize stages to the client"
topic_id: core.server.sync-stages
kind: reference
folders:
  - server_scripts
---

After the server called `player.stages.sync()`, the client reported both entries through `Client.player.stages.has`. This was checked with a connected player. Forge fake players cannot hold stages in this build.

## Issues

Replacing or clearing stages also removed ordinary player tags in the core-only setup. Use named changes when other tags must survive.
