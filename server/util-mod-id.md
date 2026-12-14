---
layout: wiki
title: "Read a mod identifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-mod-id ' + (Platform.getInfo('neoforge').getId()))
})
```

## What it does

The loader mod entry reports the ID `neoforge`.
