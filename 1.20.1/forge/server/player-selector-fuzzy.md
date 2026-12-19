---
title: "Find a player by part of a name"
topic_id: core.server.player-selector-fuzzy
kind: reference
folders:
  - server_scripts
---

Load `dev.latvian.mods.kubejs.core.PlayerSelector` as S with `Java.loadClass()`. Both `S.fuzzyName('audit').getPlayer(server)` and `S.of('AuDiT').getPlayer(server)` found ForgeAudit. Identity, UUID and full name matched the same player.
