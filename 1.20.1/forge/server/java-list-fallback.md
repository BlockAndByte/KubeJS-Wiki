---
title: "Wrap a value as a list"
topic_id: core.server.java-list-fallback
kind: reference
folders:
  - server_scripts
---

Load `dev.latvian.mods.kubejs.util.ListJS` with `Java.loadClass()`. Calling `orEmpty(null)` returned an empty list. Calling `orSelf(7)` kept 7 as the first element. Converting `[2, 2, 3]` with `ofSet()` kept two distinct values.
