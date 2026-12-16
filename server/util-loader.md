---
layout: wiki
title: "Check the active mod loader"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-loader ' + (Platform.isForge() + ' / ' + Platform.isFabric()))
})
```

## What it does

On this NeoForge build, `isForge()` returns `true` and `isFabric()` returns `false`.
