---
title: Read a public command’s ID
topic_id: core.server.guide-commands-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-id.example
section: Server scripts
related:
  - core.server.guide-collections-command-literal
  - core.server.guide-commands-input
  - core.server.guide-commands-parse
  - core.server.guide-commands-remaining
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info('Read a public commands ID = ' + event.id)
})
```

## What it does

Reads the registered identifier `garden_status` inside its callback.
