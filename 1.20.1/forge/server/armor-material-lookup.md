---
title: "Look up an armor material"
topic_id: core.server.armor-material-lookup
kind: reference
folders:
  - server_scripts
---

Load `dev.latvian.mods.kubejs.item.ItemBuilder` and use `toArmorMaterial('diamond')`. The material's `getName()` returned diamond. Passing a missing name selected iron. Use the explicit getter because `.name` resolved to a function here.
