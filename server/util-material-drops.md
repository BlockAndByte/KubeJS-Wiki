---
layout: wiki
title: "Read iron material drops"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolMaterial = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
  const iron = new MutableToolMaterial(Materials.wrap('iron'))
  console.info('util-material-drops ' + (iron.getIncorrectBlocksForDropsTag()))
})
```

## What it does

The iron material copy reports `minecraft:incorrect_for_iron_tool` for its incorrect-blocks tag.
