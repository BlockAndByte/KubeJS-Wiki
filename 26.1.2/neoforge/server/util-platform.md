---
title: Read the loader name
topic_id: core.server.util-platform
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-platform.example
section: Server scripts
related:
  - core.server.util-version-string
  - core.server.util-kube-version
  - core.server.util-game-version
  - core.server.util-pack-mode
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-platform ' + Platform.name)
})
```

## What it does

The test instance returns `neoforge`.
