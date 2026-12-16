---
layout: wiki
title: "Check the command player’s undead flag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info('Check the command players undead flag = ' + event.getPlayer().isUndead())
})
```

## What it does

The tested player returned `false` from `isUndead()`.
