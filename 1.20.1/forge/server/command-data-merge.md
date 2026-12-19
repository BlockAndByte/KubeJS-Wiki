---
title: "Merge persistent data with a command"
topic_id: core.server.command-data-merge
kind: reference
folders:
  - server_scripts
---

`/kubejs persistent_data server merge {garden:{apples:4},harvest:18}` stored both keys. `/kjs persistent_data server merge {garden:{wheat:6}}` added wheat and preserved the apples. The `kjs` alias also accepted `get garden` and `get *` after `persistent_data server`.
