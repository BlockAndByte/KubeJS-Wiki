---
title: "Reload startup code"
topic_id: core.startup.command-reload-startup
kind: reference
folders:
  - startup_scripts
---

`/kjs reload startup_scripts` ran the top-level code a second time. `StartupEvents.init` and the item registry callback each stayed at one execution. The registered item was still available. Restart Minecraft to run startup registration again.
