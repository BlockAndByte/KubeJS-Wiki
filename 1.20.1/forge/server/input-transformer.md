---
title: "Replace an ingredient without a transformer"
topic_id: core.server.input-transformer
kind: reference
folders:
  - server_scripts
---

Pass the replacement directly to replaceInput. The loaded pickaxe recipe accepted iron ingots and returned an iron pickaxe.

## Issues

The InputReplacement.transform callback did not run. The copied input reported a change but matched neither diamonds nor iron ingots. In the loaded recipe test the empty ingredient prevented the pickaxe recipe from loading. Use a direct replacement instead.
