---
layout: wiki
title: "Create a KubeJS identifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-kjs ' + ID.kjs('garden'))
})
```

## What it does

Builds the identifier `kubejs:garden`.
