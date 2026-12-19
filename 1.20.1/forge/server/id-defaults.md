---
title: "Complete a Minecraft ID"
topic_id: core.server.id-defaults
kind: reference
folders:
  - server_scripts
---

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.getID('stick')` gives `minecraft:stick`. A null value gives `minecraft:air`.
