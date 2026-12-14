---
layout: wiki
title: "Change a copied iron material speed"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolMaterial = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
  const iron = new MutableToolMaterial(Materials.wrap('iron'))
  iron.setSpeed(7.5)
  console.info('util-material-set-speed ' + (iron.getSpeed()))
})
```

## What it does

Sets the mining speed of a local material copy to `7.5`. The script leaves registered items unchanged.
