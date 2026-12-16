---
layout: wiki
title: "Read a public command’s ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info('Read a public commands ID = ' + event.getId())
})
```

## What it does

Reads the registered identifier `garden_status` inside its callback.
