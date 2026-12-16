---
layout: wiki
title: "Check the command registration environment"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Read the server log during command registration.

```javascript
// Handle ServerEvents.commandRegistry with the callback below.
ServerEvents.commandRegistry(event => {
	console.info(
		'Check the command registration environment (command single) = ' + event.isForSinglePlayer()
	)
})

// Handle ServerEvents.commandRegistry with the callback below.
ServerEvents.commandRegistry(event => {
	console.info(
		'Check the command registration environment (command multi) = ' + event.isForMultiPlayer()
	)
})
```

## What it does

The isolated server reported `false` for single-player and `true` for multiplayer. Check both flags in the environment where you register commands.
