---
layout: wiki
title: "Parse a stack string"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
  console.info('stack-item-parser ' + (Item.parseString(ops, '2x minecraft:diamond').getOrThrow().getCount()))
})
```

## What it does

Parses `2x minecraft:diamond` into a stack containing two diamonds.
