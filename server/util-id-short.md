---
layout: wiki
title: "Shorten a KubeJS identifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-id-short ' + (ID.reduceKjs('kubejs:garden') + ' / ' + ID.reduceKjs('minecraft:diamond_hoe')))
})
```

## What it does

Shortens `kubejs:garden` to `garden` and retains `minecraft:diamond_hoe`.
