---
title: Look up mod information
topic_id: core.server.util-mod-info
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-mod-info.example
section: Server scripts
related:
  - core.server.util-client
  - core.server.util-mod-check
  - core.server.util-mod-id
  - core.server.util-mod-name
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
