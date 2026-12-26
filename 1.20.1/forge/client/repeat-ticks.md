---
title: "Repeat a client callback in ticks"
topic_id: core.client.repeat-ticks
kind: guide
folders:
  - client_scripts
examples:
  - core.client.repeat-ticks.example1
---

> Use an isolated test world.

Load this client script before joining the test world.

`kubejs/client_scripts/repeat-ticks.js`

## Syntax

`Client.scheduleRepeatingInTicks(interval, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `interval` | `2` | Time between calls. |
| `callback` | `e => { … }` | Runs at each scheduled interval until the task stops. |

`e.clear()`

`Client.schedule(delay, callback).clear()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `delay` | `Duration.ofMillis(200)` | Time to wait before running the callback. |
| `callback` | `e => { … }` | Runs after the delay. |

Pass a delay in ticks and stop the repeating task with `e.clear()`.

## Example

```javascript
// Repeat a client callback in ticks.
let tick = 0,
	single = 0,
	loop = 0,
	duration = 0,
	seen = false,
	canceled = 0,
	proxy = 0
// Schedule the callbacks on tick 12 and compare counts at tick 50.
ClientEvents.tick(event => {
	tick++
	if (tick === 12) {
		// The delay is in ticks. The function runs when the delay expires.
		Client.scheduleInTicks(2, e => {
			single++
			seen =
				typeof e.client === 'undefined' &&
				Client.level != null &&
				e.ofTicks &&
				!e.repeating
		})
		// Repeat a client callback in ticks.
		Client.scheduleRepeatingInTicks(2, e => {
			if (++loop === 3) e.clear()
		})
		// Repeat a client callback in ticks.
		Client.scheduleRepeating(Duration.ofMillis(50), e => duration++)
		// Repeat a client callback in ticks.
		Client.schedule(Duration.ofMillis(200), e => canceled++).clear()
		// Repeat a client callback in ticks.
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
			'timing ' +
				[single, loop, duration, seen, canceled, proxy].join('/')
		)
})
```

## What it does

`Client.scheduleRepeatingInTicks(2, callback)` ran three times before the callback stopped it with `clear()`. Clearing a scheduled duration before it fired prevented the call.

## Issues

> `Client.scheduleRepeating(Duration.ofMillis(50), callback)` ran just once. Use the tick-based method for repetition on this build.
