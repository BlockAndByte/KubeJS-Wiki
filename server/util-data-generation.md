---
layout: wiki
title: "Check for data generation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-data-generation ' + Platform.isGeneratingData())
})
```

## What it does

The normal test server returned `false` for data generation.
