---
title: "Change player experience"
topic_id: core.server.player-xp
kind: reference
folders:
  - server_scripts
---

Experience levels and experience points have separate methods. In a player event, use `event.player` for the player who triggered it.

## Syntax

| Call | Observed effect |
| --- | --- |
| `player.setXpLevel(3)` | Set the level to 3. |
| `player.addXPLevels(2)` | Raise the level from 3 to 5. |
| `player.setXp(3)` | Set the point count to 3. |
| `player.addXP(1)` | Raise the point count from 3 to 4. |

Read `player.xpLevel` for levels and `player.xp` for points. The capitalization differs between `setXp` and `addXP`.
