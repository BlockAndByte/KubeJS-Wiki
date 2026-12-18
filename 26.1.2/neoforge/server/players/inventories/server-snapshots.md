---
title: Check stored inventory snapshots
topic_id: core.server.server-snapshots
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-snapshots.example
section: Server scripts
related:
  - core.server.inventory-local-find-missing
  - core.server.inventory-local-mutable
  - core.server.inventory-local-validate
  - core.server.check-slot-permissions
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('server-snapshots ' + (event.server.restoreInventories().size() >= 0))
})
```

## What it does

Reads the size of the server’s inventory restoration map. A nonnegative size returns `true`. This example leaves the map unchanged.
