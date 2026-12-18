---
title: Read the KubeJS build version
topic_id: core.server.util-kube-version
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-kube-version.example
section: Server scripts
related:
  - core.server.util-version-number
  - core.server.util-version-string
  - core.server.util-platform
  - core.server.util-game-version
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-kube-version ' + Platform.modVersion)
})
```

## What it does

Reports the KubeJS version `26.1.2-8.0.8` in the test instance.
