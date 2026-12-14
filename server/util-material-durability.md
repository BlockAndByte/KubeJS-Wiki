---
layout: wiki
title: "Read iron material durability"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolMaterial = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
  const iron = new MutableToolMaterial(Materials.wrap('iron'))
  console.info('util-material-durability ' + (iron.getDurability()))
})
```

## What it does

The iron material copy reports `250` for its durability.
