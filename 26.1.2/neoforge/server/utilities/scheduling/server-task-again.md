---
title: Reschedule a task
topic_id: core.server.server-task-again
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-task-again.example
section: Server scripts
related:
  - core.server.server-task-repeat-ticks
  - core.server.server-task-repeat-time
  - core.server.server-task-delay
  - core.server.scheduler-reset
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`pending.reschedule()` recalculates the deadline using the delay already on the task.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Schedule the callback and keep its task handle.
	// Ticks, callback.
	const pending = event.server.scheduleInTicks(2, task => {
		console.info('server-task-again ' + (task.timer + ' / ' + task.ofTicks))
	})
	pending.reschedule()
})
```

## What it does

Recalculates the deadline of a pending task while keeping its two-tick timer. The callback reports `2 / true`, confirming the stored delay and tick mode.
