---
title: "Increase a player statistic"
topic_id: core.server.stat-add
kind: reference
folders:
  - server_scripts
---

Given a registered jump statistic named `jump`, calling `player.stats.set(jump, 5)` followed by `player.stats.add(jump, 8)` yielded 13 through both `player.stats.get(jump)` and `player.stats.jumps`.
