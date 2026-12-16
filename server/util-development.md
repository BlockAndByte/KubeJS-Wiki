---
layout: wiki
title: "Check the development environment"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-development ' + Platform.isDevelopmentEnvironment())
})
```

## What it does

The isolated NeoForge development server returned `true`. A launcher installation can return a different value.
