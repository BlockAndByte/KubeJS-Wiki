---
layout: wiki
title: "Read iron tier repair"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolTier = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolTier')
  const iron = new MutableToolTier(Materials.wrap('iron'))
  console.info('util-tier-repair ' + (iron.getRepairItemsTag()))
})
```

## What it does

The iron tier copy reports `minecraft:iron_tool_materials` for its repair item tag.
