---
title: "Parse a number with a fallback"
topic_id: core.server.parse-long
kind: reference
folders:
  - server_scripts
---

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.parseLong('52', 5)` returns 52. Replacing the first argument with `'invalid'` returns the fallback value 5.
