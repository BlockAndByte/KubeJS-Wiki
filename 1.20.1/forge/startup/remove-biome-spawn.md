---
title: "Remove a biome spawn"
topic_id: core.startup.remove-biome-spawn
kind: reference
folders:
  - startup_scripts
---

Set `settings.biomes` to `'minecraft:forest'` and `settings.mobs` to `'minecraft:pig'` in the `event.removeSpawns` callback. The original forest listed pigs and sheep. After the change the forest still listed sheep but no pigs.
