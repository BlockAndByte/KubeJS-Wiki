---
title: "Check whether a mod is loaded"
topic_id: core.server.mod-loaded
kind: reference
folders:
  - server_scripts
---

Check `Platform.isLoaded('kubejs')` before requesting mod details. The installed KubeJS entry returned true and an unknown ID returned false.

## Issues

Calling `Platform.getInfo` on a missing ID created a placeholder with version `0.0.0`. A later `Platform.isLoaded` check then returned true for that absent mod.
