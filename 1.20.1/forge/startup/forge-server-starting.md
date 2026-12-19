---
title: "Compare Forge server startup with KubeJS loading"
topic_id: core.startup.forge-server-starting
kind: reference
folders:
  - startup_scripts
---

The startup listener for `net.minecraftforge.event.server.ServerStartingEvent` ran after the KubeJS `ServerEvents.loaded` observation and before the first `ServerEvents.tick` observation on the dedicated server. Register this listener through `ForgeEvents.onEvent`.
