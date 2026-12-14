---
layout: wiki
title: "Change a copied iron tier enchantability"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolTier = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolTier')
  const iron = new MutableToolTier(Materials.wrap('iron'))
  iron.setEnchantmentValue(18)
  console.info('util-tier-set-enchantability ' + (iron.getEnchantmentValue()))
})
```

## What it does

Sets the enchantment value of a local tier copy to `18`. The script leaves registered items unchanged.
