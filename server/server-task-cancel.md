---
layout: wiki
title: "Cancel a pending task"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial fired value.
	let fired = false
	// Schedule the callback and keep its task handle.
	const pending = event.server.scheduleInTicks(2, () => {
		fired = true
	})
	pending.clear()
	// Server using the values below.
	event.server.scheduleInTicks(6, () => {
		console.info('server-task-cancel ' + fired)
	})
})
```

## What it does

Cancels the pending callback directly. The later check logged `false` after the original deadline.
