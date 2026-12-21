---
title: Schedule a callback after a duration
topic_id: core.server.server-task-time
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-task-time.example
section: Server scripts
related:
  - core.server.scheduler-reset
  - core.server.run-code-on-a-tick-interval
  - core.server.server-task-ticks
  - core.server.schedule-a-repeating-server-callback
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`server.schedule(delay, callback)` runs the callback once after 50 milliseconds. The callback receives its task handle.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial runs value.
	let runs = 0
	// Give the duration in milliseconds and a callback to run when due.
	event.server.schedule(Java.loadClass('java.time.Duration').ofMillis(50), task => {
		runs++

		console.info('server-task-time ' + (runs + ' / ' + task.ofTicks))
	})
})
```

## What it does

Requests a 50-millisecond delay using a Java duration. The callback ran once and reported `ofTicks` as `false`. The server processes timers on ticks, so the delay is not an exact wall-clock guarantee.
