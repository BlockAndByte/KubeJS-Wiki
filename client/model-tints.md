---
layout: wiki
title: "Supply an item tint array"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
ClientEvents.generateAssets('after_mods', event => {
  const array = Java.loadClass('com.google.gson.JsonArray')
  event.itemModel('example:tinted', model => {
    model.parent('minecraft:item/generated')
    model.texture(['layer0'], 'minecraft:item/diamond')
  }, new array())
})
```

## What it does

The third argument adds a `tints` array to the item definition. This example passes an empty array. This generates a resource without registering new content.
