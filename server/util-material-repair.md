---
layout: wiki
title: "Read iron material repair"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolMaterial = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
  const iron = new MutableToolMaterial(Materials.wrap('iron'))
  console.info('util-material-repair ' + (iron.getRepairItemsTag()))
})
```

## What it does

The iron material copy reports `minecraft:iron_tool_materials` for its repair item tag.
