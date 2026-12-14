---
layout: wiki
title: "Read a mod version"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-mod-version ' + (Platform.getInfo('neoforge').getVersion()))
})
```

## What it does

The installed NeoForge entry reports version `26.1.2.130`.
