---
title: "Resolve a script file path"
topic_id: core.server.file-resolution
kind: reference
folders:
  - server_scripts
---

`getFileFromPath('kubejs/server_scripts/probe.js')` on `dev.latvian.mods.kubejs.util.UtilsJS` returned a file ending in `probe.js`. Both an empty string and null returned null. Resolving a path alone does not verify that a file exists.
