---
title: Check whether a mod is loaded
topic_id: core.server.util-mod-check
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-mod-check.example
section: Server scripts
related:
  - core.server.util-mod-list
  - core.server.util-client
  - core.server.util-mod-info
  - core.server.util-mod-id
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-mod-check ' +
			(Platform.isLoaded('kubejs') + ' / ' + Platform.isLoaded('missing_example'))
	)
})
```

## What it does

The test recognized `kubejs` and rejected the missing example ID.
