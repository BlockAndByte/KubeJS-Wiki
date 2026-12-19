---
title: "Keep player data separate"
topic_id: core.server.player-data-isolation
kind: reference
folders:
  - server_scripts
---

With two players online, only the player given the `gardener` stage saw it after `player.stages.sync()`. A value of 73 stored through `player.persistentData.putInt` read back as 0 for the other player. Each received a different item in slot 0. Clearing both inventories and removing the stage reached both clients.
