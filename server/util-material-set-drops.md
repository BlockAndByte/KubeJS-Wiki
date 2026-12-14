---
layout: wiki
title: "Change a copied iron material drops"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolMaterial = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
  const iron = new MutableToolMaterial(Materials.wrap('iron'))
  iron.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_wooden_tool')
  console.info('util-material-set-drops ' + (iron.getIncorrectBlocksForDropsTag()))
})
```

## What it does

Sets the incorrect-blocks tag of a local material copy to `minecraft:incorrect_for_wooden_tool`. The script leaves registered items unchanged.
