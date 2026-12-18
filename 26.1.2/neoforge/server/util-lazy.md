---
title: Cache a calculated value
topic_id: core.server.util-lazy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-lazy.example
section: Server scripts
related:
  - core.server.util-list
  - core.server.util-reset
  - core.server.util-count
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial calls value.
	let calls = 0
	// Store the lazy result in value.
	const value = Utils.lazy(() => ++calls)
	console.info('util-lazy ' + (value.get() + ' / ' + value.get() + ' / ' + calls))
})
```

## What it does

Two reads returned one. The counter shows that the supplier ran once.
