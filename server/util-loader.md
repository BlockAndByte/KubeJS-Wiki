---
layout: wiki
title: "Check the active mod loader"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-loader ' + (Platform.isForge() + ' / ' + Platform.isFabric()))
})
```

## What it does

On this NeoForge build, `isForge()` returns `true` and `isFabric()` returns `false`.
