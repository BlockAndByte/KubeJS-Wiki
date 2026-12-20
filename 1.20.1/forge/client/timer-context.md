---
title: "Access the client in a timer"
topic_id: core.client.timer-context
kind: guide
folders:
  - client_scripts
examples:
  - core.client.timer-context.example1
---

> Use an isolated test world.

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/timer-context.js`

```javascript
// Access the client in a timer.
let tick = 0,
	single = 0,
	loop = 0,
	duration = 0,
	seen = false,
	canceled = 0,
	proxy = 0
ClientEvents.tick(event => {
	tick++
	if (tick === 12) {
		// Pass the delay in ticks and callback.
		Client.scheduleInTicks(2, e => {
			single++
			seen =
				typeof e.client === 'undefined' &&
				Client.level != null &&
				e.ofTicks &&
				!e.repeating
		})
		// Access the client in a timer.
		Client.scheduleRepeatingInTicks(2, e => {
			if (++loop === 3) e.clear()
		})
		// Access the client in a timer.
		Client.scheduleRepeating(Duration.ofMillis(50), e => duration++)
		// Access the client in a timer.
		Client.schedule(Duration.ofMillis(200), e => canceled++).clear()
		// Access the client in a timer.
		setTimeout(e => {
			if (
				typeof e.client === 'undefined' &&
				Client.level != null &&
				!e.ofTicks &&
				e.timer === 100
			)
				proxy++
		}, Duration.ofMillis(100))
	}
	if (tick === 50)
		console.info(
			'CORE1201 timing ' +
				[single, loop, duration, seen, canceled, proxy].join('/') +
				' END'
		)
})
```

## What it does

Use `Client.level` inside callbacks from `Client.scheduleInTicks()` and `setTimeout()`. Both callbacks had a live level through `Client`. Their argument’s `client` field was undefined. The tick callback reported `ofTicks` as true and the 100-millisecond timeout reported false with `timer` equal to 100. The client’s `scheduledEvents` property and its getter returned the same queue.
