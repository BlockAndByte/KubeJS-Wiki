---
layout: wiki
title: "Check stored inventory snapshots"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('server-snapshots ' + (event.server.restoreInventories().size() >= 0))
})
```

## What it does

Reads the size of the server’s inventory restoration map. A nonnegative size returns `true`. This example leaves the map unchanged.
