---
layout: wiki
title: "Read a component equality predicate"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
  const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
  const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
  console.info('data-component-predicate ' + (Components.readPredicate(ops, new Reader('[minecraft:damage=4]')).get('minecraft:damage')))
})
```

## What it does

The predicate parser reads a damage equality condition with value 4.
