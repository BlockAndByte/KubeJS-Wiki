---
title: "Set a player's respawn point"
topic_id: core.server.player-spawn
kind: reference
folders:
  - server_scripts
---

The assignment `player.spawnLocation = player.level.getBlock(2, 80, 3)` stored all three coordinates and enabled forced respawn. This check read back the setting without killing the player.
