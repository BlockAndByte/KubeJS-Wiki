---
title: "Find the block containing a point"
topic_id: core.server.vector-floor
kind: reference
folders:
  - server_scripts
---

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.blockPosOf(Helpers.vec3Of([-1.25, 3.75, 9.25]))` returned (-2, 3, 9). Negative coordinates round down too.
