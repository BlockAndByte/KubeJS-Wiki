---
title: "Check block atlas support"
topic_id: core.client.atlas-sprite-registry
kind: reference
folders:
  - client_scripts
---

The Forge client created the block atlas during resource loading.

## Issues

The listener for `minecraft:textures/atlas/blocks.png` received zero callbacks. The [Forge handler in this release](https://github.com/kube-mods/kubejs/blob/ba142541dcc1d230383f4a55e38dd92ff10d1029/forge/src/main/java/dev/latvian/mods/kubejs/forge/KubeJSForgeClient.java#L79-L82) has the dispatch code commented out. Do not depend on this event for sprite registration on this build.
