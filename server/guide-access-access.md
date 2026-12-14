---
layout: wiki
title: "Get the underlying registry access"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  console.info('Get the underlying registry access = ' + (access.registryAccess() != null))
})
```

## What it does

The container’s registry access is available when the server loads.
