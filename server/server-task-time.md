---
layout: wiki
title: "Schedule a callback after a duration"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial runs value.
	let runs = 0
	// Server using the values below.
	event.server.schedule(Java.loadClass('java.time.Duration').ofMillis(50), task => {
		runs++

		console.info('server-task-time ' + (runs + ' / ' + task.ofTicks))
	})
})
```

## What it does

Requests a 50-millisecond delay using a Java duration. The callback ran once and reported `ofTicks` as `false`. The server processes timers on ticks, so the delay is not an exact wall-clock guarantee.
