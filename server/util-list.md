---
layout: wiki
title: "Build a list and a map"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const list = Utils.newList()
  list.add('minecraft:diamond_hoe')
  const map = Utils.newMap()
  map.put('hoe', list.get(0))
  console.info('util-list ' + (list.get(0) + ' / ' + map.get('hoe') + ' / ' + Utils.emptyList().size() + ' / ' + Utils.emptyMap().size()))
})
```

## What it does

Adds a hoe ID to a list and stores it under `hoe` in the map. Both empty helpers returned collections of size zero.
