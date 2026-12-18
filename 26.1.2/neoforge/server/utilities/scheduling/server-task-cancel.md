---
title: Cancel a pending task
topic_id: core.server.server-task-cancel
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-task-cancel.example
section: Server scripts
related:
  - core.server.scheduler-cancel-id
  - core.server.server-task-cancel-id
  - core.server.scheduler-order
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial fired value.
	let fired = false
	// Schedule the callback and keep its task handle.
	// Ticks, callback.
	const pending = event.server.scheduleInTicks(2, () => {
		fired = true
	})
	pending.clear()
	// Server using the values below.
	// Ticks, callback.
	event.server.scheduleInTicks(6, () => {
		console.info('server-task-cancel ' + fired)
	})
})
```

## What it does

Cancels the pending callback directly. The later check logged `false` after the original deadline.
