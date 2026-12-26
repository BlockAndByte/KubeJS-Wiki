---
title: Schedule a server callback
topic_id: core.server.schedule-a-server-callback
kind: guide
folders:
  - server_scripts
examples:
  - core.server.schedule-a-server-callback.example
section: Server scripts
related:
  - core.server.server-task-ticks
  - core.server.schedule-a-repeating-server-callback
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `setTimeout(callback, delay)` to run a callback once. The delay `2t` is two game ticks. The returned handle can be passed to `clearTimeout()`.

## Syntax

`setTimeout(callback, delay)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `() => { … }` | Runs once after the specified delay. |
| `delay` | `'2t'` | Time to wait before running the callback. |

`setTimeout(callback, delay)` runs the callback once. The string `2t` means two game ticks.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Access the persistent data used by this example.
	const data = event.server.persistentData
	// setTimeout: callback, delay. data.putInt: key, value.
	setTimeout(() => data.putInt('torch_timer', 1), '2t')
})
```

## What it does

Writes a server persistent-data marker after two ticks.
