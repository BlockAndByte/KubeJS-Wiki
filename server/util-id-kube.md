---
layout: wiki
title: "Apply the KubeJS namespace"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-kube ' + ID.kjsString('garden'))
})
```

## What it does

Adds `kubejs` when the input has no namespace. The result is `kubejs:garden`.
