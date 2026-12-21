---
title: "Read a player’s statistics"
topic_id: core.server.player-stats
kind: reference
folders:
  - server_scripts
---

Use `player.stats` in a server callback. Choose the getter for the action you want to count. Block, item and entity statistics each need the corresponding registry ID.

| Getter on `player.stats` | What it counts |
| --- | --- |
| `getBlocksMined('minecraft:stone')` | Stone mined |
| `getItemsCrafted('minecraft:stick')` | Sticks crafted |
| `getItemsDropped('minecraft:stick')` | Sticks dropped |
| `getItemsPickedUp('minecraft:stick')` | Sticks picked up |
| `getItemsBroken('minecraft:diamond_hoe')` | Diamond hoes broken |
| `getItemsUsed('minecraft:diamond_hoe')` | Uses of a diamond hoe |
| `getKilled('minecraft:pig')` | Pigs killed by the player |
| `getKilledBy('minecraft:zombie')` | Times a zombie killed the player |

Each getter was checked against a different stored value. The checks verified the lookups, not which gameplay actions increment each counter.

## Issues

> Calling `PlayerStatsJS.wrapStat('minecraft:jump')` directly raised a null pointer exception twice in this build. Passing the registered `Stats.JUMP` ID or the existing statistic worked. This finding concerns the Java helper only.
