---
layout: wiki
title: "Wrap the item registry by ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  console.info('Wrap the item registry by ID = ' + (access.wrapRegistry('minecraft:item') != null))
})
```

## What it does

Using `minecraft:item` returns a registry wrapper. The null check reports `true`.
