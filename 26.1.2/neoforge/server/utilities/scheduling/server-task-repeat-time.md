---
title: Repeat a task on a timer
topic_id: core.server.server-task-repeat-time
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-task-repeat-time.example
section: Server scripts
related:
  - core.server.scheduler-order
  - core.server.server-task-repeat-ticks
  - core.server.server-task-again
  - core.server.server-task-delay
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`server.scheduleRepeating(delay, callback)` repeats the callback every 50 milliseconds. The callback receives its task handle.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial runs value.
	let runs = 0
	// Server using the values below.
	// Interval, callback.
	event.server.scheduleRepeating(Java.loadClass('java.time.Duration').ofMillis(50), task => {
		runs++
		if (runs === 1) return
		task.clear()
		console.info('server-task-repeat-time ' + (runs + ' / ' + task.ofTicks))
	})
})
```

## What it does

Requests a repeating 50-millisecond timer. The second callback clears the timer and logs `2 / false`.
