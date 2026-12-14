---
layout: wiki
title: "Check whether a mod is loaded"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-mod-check ' + (Platform.isLoaded('kubejs') + ' / ' + Platform.isLoaded('missing_example')))
})
```

## What it does

The test recognized `kubejs` and rejected the missing example ID.
