---
title: Check for data generation
topic_id: core.server.util-data-generation
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-data-generation.example
section: Server scripts
related:
  - core.planned.built-in-mod-support
  - core.server.util-loader
  - core.server.util-development
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-data-generation ' + Platform.generatingData)
})
```

## What it does

The normal test server returned `false` for data generation.
