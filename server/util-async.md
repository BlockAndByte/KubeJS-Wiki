---
layout: wiki
title: "Read a background calculation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the supply async result in task.
	const task = Utils.supplyAsync(() => 6 * 7)
	task.thenAccept(result => {
		console.info('util-async ' + result)
	})
})
```

## What it does

The calculation returns 42. `thenAccept` logs that result when it becomes available.

## Issues

> Waiting synchronously with a five-second timeout inside the loading callback timed out. The completion callback worked.
