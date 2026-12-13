---
layout: wiki
title: "Read an item ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const hoe = Item.of('minecraft:diamond_hoe')
  console.info('identity ' + hoe.getId() + ' ' + hoe.getMod() + ' ' + hoe.getIdLocation() + ' ' + hoe.getKey() + ' ' + hoe.getRegistryId())
})
```

## What it does

Logs the identifier, namespace, item key and registry key. The hoe belongs to the `minecraft:item` registry.
