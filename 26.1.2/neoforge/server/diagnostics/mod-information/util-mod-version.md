---
title: Read a mod version
topic_id: core.server.util-mod-version
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-mod-version.example
section: Server scripts
related:
  - core.server.util-mod-id
  - core.server.util-mod-name
  - core.server.util-mod-info
  - core.server.util-mod-list
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-mod-version ' + Platform.getInfo('neoforge').version)
})
```

## What it does

The installed NeoForge entry reports version `26.1.2.130`.
