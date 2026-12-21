---
title: "Repeat a duration through the scheduler"
topic_id: core.server.duration-queue
kind: guide
folders:
  - server_scripts
examples:
  - core.server.duration-queue.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/duration-queue.js`

## Syntax

`queue.schedule(duration, repeat, callback)`

On the scheduler itself, supply a Java duration and set `repeat` to `true`. The callback stops itself after three invocations.

## Example

```javascript
// Repeat a duration through the scheduler.
let n = 0
let runs = 0
let stray = 0
let activeId = 0
// Count server ticks to coordinate the two cancellations.
ServerEvents.tick(event => {
	n++
	// Access the server scheduler.
	const queue = event.server.getScheduledEvents()
	if (n === 4) {
		// Schedule a one-shot task four ticks ahead and cancel it immediately.
		var early = queue.schedule(4, true, false, t => stray++)
		queue.clear(early.id)
		// Keep the ID of a nine-tick task for cancellation on tick seven.
		var late = queue.schedule(9, true, false, t => stray++)
		activeId = late.id
		var delay = Java.loadClass('java.time.Duration').ofMillis(5)
		// Repeat at the five-millisecond delay until the callback clears itself.
		queue.schedule(delay, true, t => {
			runs++
			if (runs === 3) t.clear()
		})
	}
	if (n === 7) queue.clear(activeId)
	if (n === 20) {
		console.info('schedule ' + [runs, stray, activeId > 0].join('/'))
	}
})
```

## What it does

The direct scheduler call `queue.schedule(delay, true, callback)` accepted a Java duration of five milliseconds and a repeating flag. The callback cleared its own handle on the third call and stopped repeating.
