---
title: "Tick a block entity on both sides"
topic_id: core.startup.tile-tick-both
kind: reference
folders:
  - startup_scripts
---

Inside a block entity builder, `info.tick(callback)` advanced the server and client tick counters. The form `info.tick(4, 1, callback)` also ran on both sides. Its server callback sent the value 73 on tick 9.
