---
layout: wiki
title: "Schedule a repeating server callback"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use `setInterval(callback, delay)` for repeated callbacks and `clearInterval(handle)` to stop them.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Access the persistent data used by this example.
	const data = event.server.persistentData
	// Set the initial pulses value.
	let pulses = 0
	// Define the handle helper.
	const handle = setInterval(() => {
		pulses++
		data.putInt('torch_pulses', pulses)
		if (pulses === 3) clearInterval(handle)
	}, '2t')
})
```

## What it does

Runs every two game ticks and stops after writing a count of three.
