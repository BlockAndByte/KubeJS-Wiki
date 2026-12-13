---
layout: wiki
title: "Generate a block model"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
ClientEvents.generateAssets('after_mods', event => {
  event.blockModel('example:stone', model => {
    model.parent('minecraft:block/cube_all')
    model.texture('all', 'minecraft:block/stone')
  })
})
```

## What it does

Creates `models/block/stone.json` with a cube parent and the stone texture on every face. This generates a resource without registering new content.
