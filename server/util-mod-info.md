---
layout: wiki
title: "Look up mod information"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-mod-info ' + Platform.getInfo('kubejs').name)
})
```

## What it does

The `name` property of the KubeJS entry reads `KubeJS`.
