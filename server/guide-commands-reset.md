---
layout: wiki
title: "Restore a command’s parse results"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
ServerEvents.command('garden_status', event => {
	// Get original from this event.
	const original = event.parseResults
	// Set parse results using the values below.
	event.parseResults = original
	console.info('Restore a commands parse results = ' + (event.parseResults == original))
})
```

## What it does

Sets the original parse result back on the event. The identity comparison confirms that the same object is returned.
