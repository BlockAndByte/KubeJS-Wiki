---
layout: wiki
title: "Count available registries"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  console.info('Count available registries = ' + (access.registries().count() > 0))
})
```

## What it does

The stream contains more than zero registries. Call `registries()` again if you need another stream.
