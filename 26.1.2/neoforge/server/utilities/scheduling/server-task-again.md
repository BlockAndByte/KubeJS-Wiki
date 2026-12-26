---
title: "Reschedule a task"
topic_id: core.server.server-task-again
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-task-again.example
section: Server scripts
related:
  - core.server.server-task-repeat-ticks
---

Choose the form that fits your script. Run the examples separately.

## Reuse the original delay

**Folder** [`kubejs/server_scripts/`](../../index.md)

### Syntax

`pending.reschedule()`

Recalculates the deadline using the delay already on the task.

### Example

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

### What it does

Recalculates the deadline of a pending task while keeping its two-tick timer. The callback reports `2 / true`, confirming the stored delay and tick mode.

## Reschedule with a new delay

**Folder** [`kubejs/server_scripts/`](../../index.md)

### Syntax

`pending.reschedule(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `3` | New delay before the task runs again. |

`pending.reschedule(ticks)` replaces the delay of a pending tick task.

### Example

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

### What it does

Changes the pending timer from two to three ticks. The callback reports `3 / true`, confirming the stored delay and tick mode.
