---
layout: wiki
title: "Serialize a component map"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
  const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
  const Builder = Java.loadClass('java.lang.StringBuilder')
  console.info('data-component-map-text ' + (Components.mapToString(new Builder(), ops, Components.mapOf({ 'minecraft:damage': 4 })).toString()))
})
```

## What it does

The map serializes as `[damage=4]`.
