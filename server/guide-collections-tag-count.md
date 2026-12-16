---
layout: wiki
title: "Check for registry elements during tag loading"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Apply these tag changes when tags load or reload.
ServerEvents.tags('item', event => {
	console.info(
		'Check for registry elements during tag loading = ' + (event.getElementIds().size() > 0)
	)
})
```

## What it does

The item tag callback can see the registry’s element IDs before the world finishes loading.
