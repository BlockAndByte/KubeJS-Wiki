---
layout: wiki
title: "Change a copied iron material durability"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolMaterial = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
  const iron = new MutableToolMaterial(Materials.wrap('iron'))
  iron.setDurability(475)
  console.info('util-material-set-durability ' + (iron.getDurability()))
})
```

## What it does

Sets the durability of a local material copy to `475`. The script leaves registered items unchanged.
