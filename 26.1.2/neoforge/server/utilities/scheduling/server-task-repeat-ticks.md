---
title: Repeat a task every two ticks
topic_id: core.server.server-task-repeat-ticks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-task-repeat-ticks.example
section: Server scripts
related:
  - core.server.server-task-cancel-id
  - core.server.server-task-again
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.server.scheduleRepeatingInTicks(delay, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `delay` | `2` | Time to wait before running the callback. |
| `callback` | `task => { … }` | Runs at each scheduled interval until the task stops. |

`server.scheduleRepeatingInTicks(delay, callback)` repeats the callback every two ticks. The callback receives its task handle.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial runs value.
	let runs = 0
	// Pass the interval in ticks and a callback to run when due.
	event.server.scheduleRepeatingInTicks(2, task => {
		runs++
		if (runs === 1) return
		task.clear()
		console.info('server-task-repeat-ticks ' + (runs + ' / ' + task.ofTicks))
	})
})
```

## What it does

Repeats with a two-tick interval. The callback clears itself on the second execution, then logs `2 / true`.
