---
layout: wiki
title: "Generate an item model"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
ClientEvents.generateAssets('after_mods', event => {
  event.itemModel('example:hoe', model => {
    model.parent('minecraft:item/handheld')
    model.textures({ layer0: 'minecraft:item/diamond_hoe' })
  })
})
```

## What it does

Creates the handheld model in `models/item/hoe.json` and an item definition pointing to it in `items/hoe.json`. This generates a resource without registering new content.
