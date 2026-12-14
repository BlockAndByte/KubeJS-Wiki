---
layout: wiki
title: "Change a copied iron material enchantability"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolMaterial = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
  const iron = new MutableToolMaterial(Materials.wrap('iron'))
  iron.setEnchantmentValue(18)
  console.info('util-material-set-enchantability ' + (iron.getEnchantmentValue()))
})
```

## What it does

Sets the enchantment value of a local material copy to `18`. The script leaves registered items unchanged.
