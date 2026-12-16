---
layout: wiki
title: "Compare the command entity and player"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info(
		'Compare the command entity and player = ' + (event.getEntity() == event.getPlayer())
	)
})
```

## What it does

For a player invocation, the entity and player references are equal.
