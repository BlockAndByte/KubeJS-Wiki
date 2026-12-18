---
title: Create a named player head
topic_id: core.server.stack-head
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-head.example
section: Server scripts
related:
  - core.server.stack-types
  - core.server.stack-head-hash
  - core.server.stack-sized
  - core.server.stack-amount
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the player head result in head.
	const head = Item.playerHead('Steve')
	console.info('stack-head ' + (head.id + ' / ' + head.toItemString()))
})
```

## What it does

Creates a player head whose profile stores the name `Steve`. The script logs the stack without giving it to a player.
