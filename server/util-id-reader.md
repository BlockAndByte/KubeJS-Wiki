---
layout: wiki
title: "Read an identifier from a string reader"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
  console.info('util-id-reader ' + (ID.read(new Reader('minecraft:diamond_hoe')).getOrThrow().toString()))
})
```

## What it does

The parsed result unwraps to `minecraft:diamond_hoe`.
