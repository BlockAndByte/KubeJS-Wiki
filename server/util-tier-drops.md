---
layout: wiki
title: "Read iron tier drops"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
  const MutableToolTier = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolTier')
  const iron = new MutableToolTier(Materials.wrap('iron'))
  console.info('util-tier-drops ' + (iron.getIncorrectBlocksForDropsTag()))
})
```

## What it does

The iron tier copy reports `minecraft:incorrect_for_iron_tool` for its incorrect-blocks tag.
