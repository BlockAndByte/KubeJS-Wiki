---
title: Schedule a callback in ticks
topic_id: core.server.server-task-ticks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-task-ticks.example
section: Server scripts
related:
  - core.server.run-code-on-a-tick-interval
  - core.server.schedule-a-repeating-server-callback
  - core.server.schedule-a-server-callback
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.server.scheduleInTicks(delay, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `delay` | `2` | Time to wait before running the callback. |
| `callback` | `task => { … }` | Runs the task after the specified number of game ticks. |

`server.scheduleInTicks(delay, callback)` runs the callback once after two ticks. The callback receives its task handle.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial runs value.
	let runs = 0
	// Pass the interval in ticks and a callback to run when due.
	event.server.scheduleInTicks(2, task => {
		runs++

		console.info('server-task-ticks ' + (runs + ' / ' + task.ofTicks))
	})
})
```

## What it does

Schedules a single callback with a two-tick delay. The log shows one execution with `ofTicks` set to `true`.
