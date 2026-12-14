---
layout: wiki
title: "Access the registry condition context"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  console.info('Access the registry condition context = ' + (access.context() != null))
})
```

## What it does

Checks that the registry container supplies a condition context at server load.
