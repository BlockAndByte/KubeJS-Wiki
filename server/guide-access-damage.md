---
layout: wiki
title: "Read the generic damage source ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  console.info('Read the generic damage source ID = ' + (access.damageSources().generic().getType()))
})
```

## What it does

Retrieves a generic damage source and logs its type, `generic`. No entity takes damage.
