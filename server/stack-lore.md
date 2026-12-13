---
layout: wiki
title: "Add item lore"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const hoe = Item.of('minecraft:diamond_hoe').withLore(['Line one', 'Line two'])
  console.info('lore ' + hoe.toItemString())
})
```

## What it does

The serialized hoe contained both lines in order.
