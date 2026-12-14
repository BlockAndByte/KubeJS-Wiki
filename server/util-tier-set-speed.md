---
layout: wiki
title: "Change a copied iron tier speed"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolTier = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolTier')
  const iron = new MutableToolTier(Materials.wrap('iron'))
  iron.setSpeed(7.5)
  console.info('util-tier-set-speed ' + (iron.getSpeed()))
})
```

## What it does

Sets the mining speed of a local tier copy to `7.5`. The script leaves registered items unchanged.
