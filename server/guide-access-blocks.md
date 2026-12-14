---
layout: wiki
title: "Check whether the block registry has entries"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  console.info('Check whether the block registry has entries = ' + (access.block().size() > 0))
})
```

## What it does

The block registry is populated when this callback runs.
