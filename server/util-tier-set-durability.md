---
layout: wiki
title: "Change a copied iron tier durability"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolTier = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolTier')
  const iron = new MutableToolTier(Materials.wrap('iron'))
  iron.setUses(475)
  console.info('util-tier-set-durability ' + (iron.getUses()))
})
```

## What it does

Sets the durability of a local tier copy to `475`. The script leaves registered items unchanged.
