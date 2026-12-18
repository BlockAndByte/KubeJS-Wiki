---
title: Cancel a scheduled task by ID
topic_id: core.server.server-task-cancel-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-task-cancel-id.example
section: Server scripts
related:
  - core.server.scheduler-cancel-id
  - core.server.server-task-cancel
  - core.server.scheduler-order
  - core.server.server-task-repeat-ticks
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
	pending.scheduledEvents.clear(pending.id)
	// Server using the values below.
	// Ticks, callback.
	event.server.scheduleInTicks(6, () => {
		console.info('server-task-cancel-id ' + fired)
	})
})
```

## What it does

Cancels the callback by ID through its own scheduler. A check six ticks later logged `false`. Use the scheduler on the task because the server getter can return a different queue.
