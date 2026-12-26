---
title: "Change player experience"
topic_id: core.server.player-xp
kind: reference
folders:
  - server_scripts
---

Experience levels and experience points have separate methods. In a player event, use `event.player` for the player who triggered it.

## Syntax

`player.setXpLevel(level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `3` | Sets the experience level to three. |

`player.addXPLevels(levels)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `levels` | `2` | Raises the level from three to five. |

`player.setXp(points)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `points` | `3` | Sets the point count to three. |

`player.addXP(points)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `points` | `1` | Raises the point count from three to four. |

Read `player.xpLevel` for levels and `player.xp` for points. The capitalization differs between `setXp` and `addXP`.
