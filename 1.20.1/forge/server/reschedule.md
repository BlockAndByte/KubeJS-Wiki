---
title: "Change a pending delay"
topic_id: core.server.reschedule
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reschedule.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Run `/reload` after the first `RELOAD1201` message. This resets the script counter and starts the timer checks on the next pass.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/reschedule.js`

```javascript
// Change a pending delay.
let n = 0
let canceled = 0
let one = 0
let repeating = 0
let duration = 0
let deferred = 0
let onceAgain = 0
let ordinary = 0
let intervals = 0
ServerEvents.tick(event => {
	n++
	if (n === 5) {
		console.info(
			'CORE1201 globals ' + typeof setTimeout + '/' + typeof setInterval + ' END'
		)
		if (!global.second) {
			global.second = true
			console.info('RELOAD1201')
			return
		}
		var s = event.server
		var time = Java.loadClass('java.time.Duration')
		// Pass the delay in ticks and callback.
		s.scheduleInTicks(2, t => one++)
		// Pass the delay in ticks and callback.
		s.scheduleInTicks(4, t => canceled++).clear()
		// Change a pending delay.
		s.scheduleRepeatingInTicks(2, t => {
			repeating++
			if (repeating === 3) t.clear()
		})
		// Pass the delay in ticks and callback.
		s.scheduleInTicks(1, t => deferred++).reschedule(12)
		// Pass the delay in ticks and callback.
		s.scheduleInTicks(2, t => {
			onceAgain++
			t.reschedule()
		})
		// Change a pending delay.
		s.schedule(time.ofMillis(5), t => ordinary++)
		// Change a pending delay.
		s.scheduleRepeating(time.ofMillis(10), t => {
			duration++
			if (duration === 3) t.clear()
		})
		// Change a pending delay.
		var timeId = setTimeout(() => canceled++, time.ofMillis(5))
		clearTimeout(timeId)
		// Change a pending delay.
		var id = setInterval(() => {
			intervals++
			if (intervals === 3) clearInterval(id)
		}, time.ofMillis(10))
	}
	if (typeof setTimeout === 'undefined') return
	if (n === 12) console.info('CORE1201 early ' + one + '/' + deferred + ' END')
	if (n === 36) {
		console.info(
			'CORE1201 ticks ' +
				one +
				'/' +
				repeating +
				'/' +
				canceled +
				'/' +
				deferred +
				'/' +
				onceAgain +
				' END'
		)
		console.info(
			'CORE1201 durations ' + ordinary + '/' + duration + '/' + intervals + ' END'
		)
	}
})
```

## What it does

Calling `reschedule(12)` before a one-tick timer fired delayed its callback. Calling `reschedule()` from inside a one-shot callback did not cause a second call. On a repeating task, `reschedule(5)` changed the interval to five ticks. Calling `reschedule()` on the next callback kept that interval. A cleared task stayed canceled after `reschedule(1)`.
