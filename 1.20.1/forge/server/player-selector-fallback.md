---
title: "Choose a fallback player"
topic_id: core.server.player-selector-fallback
kind: reference
folders:
  - server_scripts
---

Using `PlayerSelector.name('MissingUser').or('ForgeAudit').getPlayer(server)` found ForgeAudit after the first lookup missed.

## Issues

Passing `PlayerSelector.identity(player)` to `or()` returned null for the same missing player. Passing the fallback name directly worked.
