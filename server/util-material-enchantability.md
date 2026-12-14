---
layout: wiki
title: "Read iron material enchantability"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolMaterial = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
  const iron = new MutableToolMaterial(Materials.wrap('iron'))
  console.info('util-material-enchantability ' + (iron.getEnchantmentValue()))
})
```

## What it does

The iron material copy reports `14` for its enchantment value.
