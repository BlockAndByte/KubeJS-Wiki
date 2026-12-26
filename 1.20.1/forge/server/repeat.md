---
title: "Repeat work in ticks"
topic_id: core.server.repeat
kind: guide
folders:
  - server_scripts
examples:
  - core.server.repeat.example1
---

Save this in `kubejs/server_scripts/repeat.js`. Start the server.

## Syntax

`event.server.scheduleRepeatingInTicks(interval, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `interval` | `2` | Time between calls. |
| `callback` | `task => { … }` | Runs at each scheduled interval until the task stops. |

Pass the number of ticks between calls and a function that receives the task handle.

## Example

```javascript
// Start a counter each time the server starts.
ServerEvents.loaded(event => {
	let count = 0
	// Run every two ticks and stop after three calls.
	event.server.scheduleRepeatingInTicks(2, task => {
		console.info('Repeat number ' + ++count)
		if (count === 3) task.clear()
	})
})
```

## What it does

The handle passed into `scheduleRepeatingInTicks` can stop repetition. Calling `clear()` on its third invocation prevented further calls during the test.

## Issues

> The duration-based `scheduleRepeating` ran only once with a ten-millisecond duration. Its implementation passes false for the repeating flag. Use `scheduleRepeatingInTicks` for repeating work on this build.
