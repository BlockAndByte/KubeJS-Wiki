---
title: "Cancel a timer by ID"
topic_id: core.server.timer-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.timer-id.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/timer-id.js`

```javascript
// Cancel a timer by ID.
let n = 0
let runs = 0
let stray = 0
let activeId = 0
ServerEvents.tick(event => {
	n++
	const queue = event.server.getScheduledEvents()
	if (n === 4) {
		// Cancel a timer by ID.
		var early = queue.schedule(4, true, false, t => stray++)
		queue.clear(early.id)
		// Cancel a timer by ID.
		var late = queue.schedule(9, true, false, t => stray++)
		activeId = late.id
		var delay = Java.loadClass('java.time.Duration').ofMillis(5)
		// Cancel a timer by ID.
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

The scheduler returned by `event.server.getScheduledEvents()` accepted `queue.clear(handle.id)` both immediately after scheduling and after the task had moved to the active queue. Neither canceled callback ran.
