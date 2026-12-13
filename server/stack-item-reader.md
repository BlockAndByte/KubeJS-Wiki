---
layout: wiki
title: "Read a stack with a string reader"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
  const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
  console.info('stack-item-reader ' + (Item.read(ops, new Reader('minecraft:diamond_hoe')).getOrThrow().id))
})
```

## What it does

The reader consumes a diamond hoe ID and returns a stack with that ID.
