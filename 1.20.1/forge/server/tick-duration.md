---
title: "Convert seconds to ticks"
topic_id: core.server.tick-duration
kind: reference
folders:
  - server_scripts
---

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.getTickDuration('3s')` gives 60. A numeric argument of 45 stays at 45 ticks.
