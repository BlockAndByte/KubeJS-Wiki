---
layout: wiki
title: "Change a copied iron tier repair"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolTier = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolTier')
  const iron = new MutableToolTier(Materials.wrap('iron'))
  iron.setRepairItemsTag('minecraft:planks')
  console.info('util-tier-set-repair ' + (iron.getRepairItemsTag()))
})
```

## What it does

Sets the repair item tag of a local tier copy to `minecraft:planks`. The script leaves registered items unchanged.
