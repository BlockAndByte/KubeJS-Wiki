---
layout: wiki
title: "Copy enchantments"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const hoe = Item.of('minecraft:diamond_hoe').enchant('minecraft:unbreaking', 2)
  const copy = Item.of('minecraft:iron_hoe').enchant(hoe.getEnchantments())
  console.info('copy ' + copy.toItemString())
})
```

## What it does

The iron hoe received Unbreaking II from the diamond hoe.
