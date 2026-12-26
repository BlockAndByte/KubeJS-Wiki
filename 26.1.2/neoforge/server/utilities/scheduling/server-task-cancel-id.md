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
  - core.server.server-task-repeat-ticks
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`pending.scheduledEvents.clear(clear)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `clear` | `pending.id` | Identifier of the scheduled task to cancel. |

`pending.scheduledEvents.clear(pending.id)` removes the selected task by its numeric ID. The second callback checks the result after six ticks.

## Example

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
	// Pass the interval in ticks and a callback to run when due.
	event.server.scheduleInTicks(6, () => {
		console.info('server-task-cancel-id ' + fired)
	})
})
```

## What it does

Cancels the callback by ID through its own scheduler. A check six ticks later logged `false`. The task handle identifies its own queue.
