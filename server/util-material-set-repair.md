---
layout: wiki
title: "Change a copied iron material repair"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolMaterial = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
  const iron = new MutableToolMaterial(Materials.wrap('iron'))
  iron.setRepairItemsTag('minecraft:planks')
  console.info('util-material-set-repair ' + (iron.getRepairItemsTag()))
})
```

## What it does

Sets the repair item tag of a local material copy to `minecraft:planks`. The script leaves registered items unchanged.
