---
title: "Clear player stages with a command"
topic_id: core.server.command-stage-clear
kind: reference
folders:
  - server_scripts
---

`/kjs stages clear @p` cleared the nearest player’s stages. The client confirmed the stage was gone.

## Issues

The default stage store shares Minecraft entity tags. Clearing stages also removed an ordinary player tag named `sample_tag`. Use `/kjs stages remove @p gardener` when you only want to remove gardener.
