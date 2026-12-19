---
title: "Split a resource location"
topic_id: core.server.id-parts
kind: reference
folders:
  - server_scripts
---

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.getNamespace('forge:ores')` returns `forge`. A bare name defaults to `minecraft`. `Helpers.getPath('minecraft:tools/diamond-hoe')` preserves the full path `tools/diamond-hoe`.
