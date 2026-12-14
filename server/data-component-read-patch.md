---
layout: wiki
title: "Read a bracketed component patch"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
  const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
  const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
  console.info('data-component-read-patch ' + (Components.readPatch(ops, new Reader('[minecraft:damage=4]')).getPatch('minecraft:damage').get()))
})
```

## What it does

The parsed patch overrides damage with 4.
