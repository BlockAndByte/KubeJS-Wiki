---
title: "Set integer bounds"
topic_id: core.server.integer-provider
kind: reference
folders:
  - server_scripts
---

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. Use `Helpers.intProviderOf(7)` for a fixed 7. The pair `[2, 6]` set bounds of 2 and 6. The object `{min: 3, max: 5}` set bounds of 3 and 5.
