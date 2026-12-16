---
layout: wiki
title: "Repeat a task every two ticks"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial runs value.
	let runs = 0
	// Server using the values below.
	event.server.scheduleRepeatingInTicks(2, task => {
		runs++
		if (runs === 1) return
		task.clear()
		console.info('server-task-repeat-ticks ' + (runs + ' / ' + task.ofTicks))
	})
})
```

## What it does

Repeats with a two-tick interval. The callback clears itself on the second execution, then logs `2 / true`.
