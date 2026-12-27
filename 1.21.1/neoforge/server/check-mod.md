---
title: "Check whether a mod is loaded"
topic_id: core.server.check-mod
kind: reference
folders:
  - server_scripts
---

Pass the mod ID to `Platform.isLoaded(id)`. The call returned true for `kubejs` and false for an absent mod. Use `Platform.getInfo('kubejs').version` to read the installed KubeJS build.

The legacy `Platform.isForge()` returned true on NeoForge. That flag alone cannot distinguish Forge from NeoForge.

## Related tasks

- [Set a custom label](../startup/custom-mod-name.md)
