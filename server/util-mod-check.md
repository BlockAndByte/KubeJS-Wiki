---
layout: wiki
title: "Check whether a mod is loaded"
section: Server scripts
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
