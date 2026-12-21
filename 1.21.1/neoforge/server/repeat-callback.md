---
title: "Stop a repeating timer"
topic_id: core.server.repeat-callback
kind: guide
folders:
  - server_scripts
examples:
  - core.server.repeat-callback.example1
---

Save this in `kubejs/server_scripts/repeat-callback.js`. Restart Minecraft and open a world.

## Syntax

`server.scheduleRepeatingInTicks(ticks, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `3` | Wait three game ticks between calls. |
| `callback` | `timer => { ... }` | Receive the timer so the callback can stop it. |

## Example

```javascript
// Start a short timer when a player joins.
PlayerEvents.loggedIn(event => {
	// Track the number of times this timer has fired.
	let runs = 0

	// Wait three game ticks between calls and receive the timer in each callback.
	event.server.scheduleRepeatingInTicks(3, timer => {
		runs++
		console.info('Timer run ' + runs)

		// Stop after the third message.
		if (runs == 3) {
			timer.clear()
		}
	})
})
```

## What it does

Each login starts one timer. Look for `Timer run 1` through `Timer run 3` in `logs/kubejs/server.log`.

Keep the timer returned by the scheduling call if you need to cancel it later. Inside the callback, its first argument is the timer itself.

## Related calls

| Call | What it does |
| --- | --- |
| `server.scheduleInTicks(3, callback)` | Runs once after three game ticks. |
| `server.scheduleRepeatingInTicks(3, callback)` | Repeats at three-tick intervals. |
| `server.schedule(duration, callback)` | Runs once using an elapsed-time delay. |
| `server.scheduleRepeating(duration, callback)` | Repeats using an elapsed-time delay. |
| `timer.clear()` | Cancels the pending callback or stops further repetitions. |

For an elapsed-time delay, the server check used `Java.loadClass('java.time.Duration').ofMillis(100)`. A busy game can process the callback later than the requested delay.

The same four scheduling calls work on `Client` in a client script. On both sides, clearing a timer before it fired prevented the callback. Clearing a repeating timer inside its third callback stopped the fourth call.
