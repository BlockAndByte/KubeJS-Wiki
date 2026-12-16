---
layout: wiki
title: "Reschedule a task"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Schedule the callback and keep its task handle.
	const pending = event.server.scheduleInTicks(2, task => {
		console.info('server-task-again ' + (task.timer + ' / ' + task.ofTicks))
	})
	pending.reschedule()
})
```

## What it does

Recalculates the deadline of a pending task while keeping its two-tick timer. The callback reports `2 / true`, confirming the stored delay and tick mode.
