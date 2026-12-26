---
title: Read a background calculation
topic_id: core.server.util-async
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-async.example
section: Server scripts
related:
  - core.server.util-finish
  - core.server.server-task-repeat-ticks
  - core.server.server-task-cancel-id
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Utils.supplyAsync(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `() => { … }` | Produces a result asynchronously. |

`task.thenAccept(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `result => { … }` | Receives the result when the previous task finishes. |

`Utils.supplyAsync(callback)` returns a future. Use `thenAccept(callback)` to log the value when it becomes available.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Keep the future for the multiplication result.
	const task = Utils.supplyAsync(() => 6 * 7)
	task.thenAccept(result => {
		console.info('util-async ' + result)
	})
})
```

## What it does

The calculation returns 42. `thenAccept` logs that result when it becomes available.

## Issues

> Waiting synchronously with a five-second timeout inside the loading callback timed out. The completion callback worked.
