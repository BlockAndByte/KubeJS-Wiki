---
title: "Change hunger and saturation"
topic_id: core.server.player-food
kind: reference
folders:
  - server_scripts
---

Use `player.setFoodLevel(12)` to set the food level to 12. Read the result with `player.foodLevel`.

## Syntax

`player.addFood(hunger, saturation)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hunger` | `3` | Add three food points. |
| `saturation` | `0` | Add no saturation with this food. |

The food level increased from 12 to 15. To change saturation separately, `player.setSaturation(3)` set `player.saturation` to 3.
