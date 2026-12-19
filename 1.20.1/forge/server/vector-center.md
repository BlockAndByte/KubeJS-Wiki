---
title: "Find the center of a block"
topic_id: core.server.vector-center
kind: reference
folders:
  - server_scripts
---

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.vec3Of(Helpers.blockPosOf([-2, 4, 6]))` returned the center at (-1.5, 4.5, 6.5). Read the coordinates with `x()`, `y()` and `z()`.
