---
title: Schedule a repeating server callback
topic_id: core.server.schedule-a-repeating-server-callback
kind: guide
folders:
  - server_scripts
examples:
  - core.server.schedule-a-repeating-server-callback.example
section: Server scripts
related:
  - core.server.server-task-ticks
  - core.server.schedule-a-server-callback
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `setInterval(callback, delay)` for repeated callbacks and `clearInterval(handle)` to stop them.

## Syntax

`setInterval(callback, interval)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `() => { … }` | Runs repeatedly at the supplied interval. |
| `interval` | `'2t'` | Time between calls. |

`clearInterval(handle)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `handle` | `handle` | Handle of the repeating task to stop. |

`setInterval(callback, interval)` repeats the callback every `2t` here. Save its handle for `clearInterval(handle)`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Access the persistent data used by this example.
	const data = event.server.persistentData
	// Set the initial pulses value.
	let pulses = 0
	// Define the handle helper.
	// Callback, interval.
	const handle = setInterval(() => {
		pulses++
		// Key, value.
		data.putInt('torch_pulses', pulses)
		if (pulses === 3) clearInterval(handle)
	}, '2t')
})
```

## What it does

Runs every two game ticks and stops after writing a count of three.
