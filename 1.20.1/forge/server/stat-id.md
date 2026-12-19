---
title: "Look up the jump statistic"
topic_id: core.server.stat-id
kind: reference
folders:
  - server_scripts
---

Use `Utils.getStat(Java.loadClass('net.minecraft.stats.Stats').JUMP)` to get the registered jump statistic. Its value was `minecraft:jump`.

## Issues

Passing the string `'minecraft:jump'` directly to `Utils.getStat` threw an exception in this Forge build.
