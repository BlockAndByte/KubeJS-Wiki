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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/duration-queue.js`

```javascript
// Repeat a duration through the scheduler.
let n = 0
let runs = 0
let stray = 0
let activeId = 0
ServerEvents.tick(event => {
	n++
	const queue = event.server.getScheduledEvents()
	if (n === 4) {
		// Repeat a duration through the scheduler.
		var early = queue.schedule(4, true, false, t => stray++)
		queue.clear(early.id)
		// Repeat a duration through the scheduler.
		var late = queue.schedule(9, true, false, t => stray++)
		activeId = late.id
		var delay = Java.loadClass('java.time.Duration').ofMillis(5)
		// Repeat a duration through the scheduler.
		queue.schedule(delay, true, t => {
			runs++
			if (runs === 3) t.clear()
		})
	}
	if (n === 7) queue.clear(activeId)
	if (n === 20) {
		console.info('CORE1201 schedule ' + [runs, stray, activeId > 0].join('/') + ' END')
	}
})
```

## What it does

The direct scheduler call `queue.schedule(delay, true, callback)` accepted a Java duration of five milliseconds and a repeating flag. The callback cleared its own handle on the third call and stopped repeating.
