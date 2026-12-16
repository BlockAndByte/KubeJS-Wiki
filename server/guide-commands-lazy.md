---
layout: wiki
title: "Create a command reply on demand"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	// Set the initial calls value.
	let calls = 0
	// Respond lazily using the values below.
	event.respondLazily(() => {
		calls++
		return Text.of('Command received')
	}, false)
	console.info('Create a command reply on demand = ' + calls)
})
```

## What it does

Supplies a callback that creates the reply text. The counter reached one for the tested invocation.
