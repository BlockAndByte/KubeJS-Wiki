---
title: "Schedule work in ticks"
topic_id: core.server.delay
kind: guide
folders:
  - server_scripts
examples:
  - core.server.delay.example1
---

Save this in `kubejs/server_scripts/delay.js`. Start the server.

## Syntax

`event.server.scheduleInTicks(delay, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `delay` | `2` | Time to wait before running the callback. |
| `callback` | `task => { … }` | Runs the task after the specified number of game ticks. |

`event.server.scheduleInTicks(delay, callback).clear()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `delay` | `4` | Time to wait before running the callback. |
| `callback` | `task => { … }` | Runs the task after the specified number of game ticks. |

Pass a tick count followed by the work to run once. Call `.clear()` on a pending handle to cancel it.

## Example

```javascript
// Schedule two messages when the server starts.
ServerEvents.loaded(event => {
	// Wait two ticks before writing the first message.
	event.server.scheduleInTicks(2, task => console.info('Two ticks elapsed'))
	// Cancel the four-tick callback before it can run.
	event.server.scheduleInTicks(4, task => console.info('Canceled timer ran')).clear()
})
```

## What it does

Use `server.scheduleInTicks(2, callback)` to run a callback once. Calling `clear()` on the pending handle prevented a second scheduled callback from firing.
