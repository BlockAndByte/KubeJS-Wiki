---
title: Check the active mod loader
topic_id: core.server.util-loader
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-loader.example
section: Server scripts
related:
  - core.server.util-data-generation
  - core.server.util-development
  - core.server.util-client
  - core.server.util-thread
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-loader ' + (Platform.forge + ' / ' + Platform.fabric))
})
```

## What it does

On this NeoForge build, `isForge()` returns `true` and `isFabric()` returns `false`.
