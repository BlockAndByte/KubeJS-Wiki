---
layout: wiki
title: "Read a bracketed component map"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
  const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
  const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
  console.info('data-component-read-map ' + (Components.readMap(ops, new Reader('[minecraft:damage=4]')).get('minecraft:damage')))
})
```

## What it does

The map parser accepts a bracketed damage assignment. The stored damage is 4.
