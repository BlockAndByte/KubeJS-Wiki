---
title: Reschedule with a new delay
topic_id: core.server.server-task-delay
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-task-delay.example
section: Server scripts
related:
  - core.server.server-task-repeat-time
  - core.server.server-task-again
  - core.server.scheduler-reset
  - core.server.run-code-on-a-tick-interval
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`pending.reschedule(ticks)` replaces the delay of a pending tick task.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Schedule the callback and keep its task handle.
	// Ticks, callback.
	const pending = event.server.scheduleInTicks(2, task => {
		console.info('server-task-delay ' + (task.timer + ' / ' + task.ofTicks))
	})
	pending.reschedule(3)
})
```

## What it does

Changes the pending timer from two to three ticks. The callback reports `3 / true`, confirming the stored delay and tick mode.
