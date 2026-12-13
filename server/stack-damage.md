---
layout: wiki
title: "Set item damage"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const hoe = Item.of('minecraft:diamond_hoe', { 'minecraft:damage': 7 })
  console.info('damage ' + hoe.toItemString())
})
```

## What it does

The resulting hoe had seven damage points.
