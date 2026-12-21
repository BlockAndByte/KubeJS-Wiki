---
title: "Check timer availability"
topic_id: core.server.timeout
kind: guide
folders:
  - server_scripts
examples:
  - core.server.timeout.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Run `/reload` after the first `RELOAD1201` message. This resets the script counter and starts the timer checks on the next pass.

`kubejs/server_scripts/timeout.js`

## Syntax

`setTimeout(callback, duration)`

The timeout takes the callback first and a Java duration second. Save its ID for `clearTimeout(id)`. Repeating intervals have a separate `clearInterval(id)` call.

## Example

```javascript
// Check timer availability.
let n = 0
let canceled = 0
let one = 0
let repeating = 0
let duration = 0
let deferred = 0
let onceAgain = 0
let ordinary = 0
let intervals = 0
// Start the timers on tick five after the reload and log the counters on later ticks.
ServerEvents.tick(event => {
	n++
	if (n === 5) {
		console.info(
			'globals ' + typeof setTimeout + '/' + typeof setInterval
		)
		if (!global.second) {
			global.second = true
			console.info('RELOAD1201')
			return
		}
		var s = event.server
		var time = Java.loadClass('java.time.Duration')
		// The delay is in ticks. The function runs when the delay expires.
		s.scheduleInTicks(2, t => one++)
		// The delay is in ticks. The function runs when the delay expires.
		s.scheduleInTicks(4, t => canceled++).clear()
		// Check timer availability.
		s.scheduleRepeatingInTicks(2, t => {
			repeating++
			if (repeating === 3) t.clear()
		})
		// The delay is in ticks. The function runs when the delay expires.
		s.scheduleInTicks(1, t => deferred++).reschedule(12)
		// The delay is in ticks. The function runs when the delay expires.
		s.scheduleInTicks(2, t => {
			onceAgain++
			t.reschedule()
		})
		// Check timer availability.
		s.schedule(time.ofMillis(5), t => ordinary++)
		// Check timer availability.
		s.scheduleRepeating(time.ofMillis(10), t => {
			duration++
			if (duration === 3) t.clear()
		})
		// Check timer availability.
		var timeId = setTimeout(() => canceled++, time.ofMillis(5))
		clearTimeout(timeId)
		// Check timer availability.
		var id = setInterval(() => {
			intervals++
			if (intervals === 3) clearInterval(id)
		}, time.ofMillis(10))
	}
	if (typeof setTimeout === 'undefined') return
	if (n === 12) console.info('early ' + one + '/' + deferred)
	if (n === 36) {
		console.info(
			'ticks ' +
				one +
				'/' +
				repeating +
				'/' +
				canceled +
				'/' +
				deferred +
				'/' +
				onceAgain
		)
		console.info(
			'durations ' + ordinary + '/' + duration + '/' + intervals
		)
	}
})
```

## What it does

After a full resource reload, clearing a timeout prevented the callback and clearing an interval on the third invocation stopped it there.

## Issues

> The timer globals `setTimeout` and `setInterval` were undefined on the first dedicated server load. They were functions after `/reload`.
