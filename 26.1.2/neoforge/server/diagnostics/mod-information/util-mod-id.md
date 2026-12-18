---
title: Read a mod identifier
topic_id: core.server.util-mod-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-mod-id.example
section: Server scripts
related:
  - core.server.util-mod-info
  - core.server.util-mod-name
  - core.server.util-mod-version
  - core.server.util-mod-list
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-mod-id ' + Platform.getInfo('neoforge').id)
})
```

## What it does

The loader mod entry reports the ID `neoforge`.
