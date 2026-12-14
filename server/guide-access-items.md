---
layout: wiki
title: "Check whether the item registry has entries"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  console.info('Check whether the item registry has entries = ' + (access.item().size() > 0))
})
```

## What it does

The item registry contains at least one entry. The exact count depends on the installed mods.
