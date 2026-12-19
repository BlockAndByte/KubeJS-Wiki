---
title: "Check whether an ingredient can match"
topic_id: core.server.input-match-valid
kind: reference
folders:
  - server_scripts
---

Load `dev.latvian.mods.kubejs.item.InputItem` with `Java.loadClass()`. Calling `validForMatching()` on the input from `of('2x minecraft:stick')` returned true and the count was 2. The empty input returned false.
