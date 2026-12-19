---
title: "Distinguish resource paths from file paths"
topic_id: core.server.path-overloads
kind: reference
folders:
  - server_scripts
---

In the Java `UtilsJS` helper, `getPath(java.lang.String)` extracted `tools/hoe` from `minecraft:tools/hoe` and returned `air` for an empty string. `getPath(java.lang.Object)` resolved a script file under the game directory, preserved an existing path and returned null for an empty string.
