---
layout: wiki
title: "Read the loader name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-platform ' + Platform.getName())
})
```

## What it does

The test instance returns `neoforge`.
