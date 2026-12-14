---
layout: wiki
title: "Locate the item stack parsing cache"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
  var access = Access.of()
  console.info('Locate the item stack parsing cache = ' + (access.itemStackParseCache() != null))
})
```

## What it does

The registry container exposes a cache during server startup. The check does not change its contents.
