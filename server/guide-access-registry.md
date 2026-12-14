---
layout: wiki
title: "Compare two ways to find the block registry"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  var Keys = Java.loadClass('net.minecraft.core.registries.Registries')
  console.info('Compare two ways to find the block registry = ' + (access.lookup(Keys.BLOCK).get() == access.block()))
})
```

## What it does

Looking up the block key returns the same registry as the container’s block accessor.
