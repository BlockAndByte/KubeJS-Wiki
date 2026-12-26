---
title: "Read the system clock"
topic_id: core.server.system-time
kind: guide
folders:
  - server_scripts
examples:
  - core.server.system-time.example1
---

Save this in `kubejs/server_scripts/system-time.js`. Start the server.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Utils.getSystemTime()`

Runs when the server finishes loading.

`Utils.getSystemTime()` Read the current time in milliseconds.

## Example

```javascript
// Read the server and compare two clocks at startup.
ServerEvents.loaded(event => {
	// Sample JavaScript time before reading the KubeJS clock.
	const start = Date.now()
	// Read the current time in milliseconds.
	const stamp = Utils.getSystemTime()
	// Sample JavaScript time again to bound the reading.
	const end = Date.now()
	console.info(start <= stamp && stamp <= end)
	console.info(Utils.getServer() === event.server)
})
```

## What it does

The two log lines printed true. The first compared the KubeJS millisecond timestamp with JavaScript timestamps immediately before and after the call. The second confirmed that Utils.getServer() returned the server from the event.
