---
title: "Set spawner delays and counts"
topic_id: addon.apotheosisjs.spawner-delay
kind: reference
addon_id: apotheosisjs
section: Addons
---

Requires [ApotheosisJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs/files/10299451).

## What it does

The tested setup included Patchouli and a separate mapping resource for ApotheosisJS 1.0.0. These results apply to that configuration.

For a placed spawner, `ApothSpawner.setStat` changed `spawn_count` to 6. Passing both `min_delay` and `max_delay` to `setStats` set them to 100 and 400 ticks. Reading the properties confirmed all three changes.

On a cow spawner item created with a spawn count of 7, `setItemStats` set the minimum delay to 80 and preserved the count.
