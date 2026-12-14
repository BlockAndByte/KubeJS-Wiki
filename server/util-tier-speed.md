---
layout: wiki
title: "Read iron tier speed"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolTier = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolTier')
  const iron = new MutableToolTier(Materials.wrap('iron'))
  console.info('util-tier-speed ' + (iron.getSpeed()))
})
```

## What it does

The iron tier copy reports `6` for its mining speed.
