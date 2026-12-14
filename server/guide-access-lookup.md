---
layout: wiki
title: "Look up the item registry by key"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  var Keys = Java.loadClass('net.minecraft.core.registries.Registries')
  console.info('Look up the item registry by key = ' + (access.lookup(Keys.ITEM).isPresent()))
})
```

## What it does

The item registry lookup returns a populated optional. The example checks it before using the value.
