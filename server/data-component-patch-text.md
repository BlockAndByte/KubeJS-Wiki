---
layout: wiki
title: "Serialize a component patch"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
  const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
  const Builder = Java.loadClass('java.lang.StringBuilder')
  console.info('data-component-patch-text ' + (Components.patchToString(new Builder(), ops, Components.patchOf({ 'minecraft:damage': 4 })).toString()))
})
```

## What it does

The patch serializes as `[damage=4]`.
