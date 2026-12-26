---
title: Run a background task
topic_id: core.server.util-finish
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-finish.example
section: Server scripts
related:
  - core.server.util-async
  - core.server.run-code-on-a-tick-interval
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Utils.runAsync(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `() => { … }` | Performs the work asynchronously without supplying a result. |

`Utils.runAsync(callback)` runs the supplied work on a worker thread. This callback calculates and logs the result itself.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	Utils.runAsync(() => {
		console.info('util-finish ' + 6 * 7)
	})
})
```

## What it does

The task logged 42 on a worker thread. Keep world and player updates on the game thread.
