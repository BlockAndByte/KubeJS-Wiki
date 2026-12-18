---
title: Count parsed command nodes
topic_id: core.server.guide-commands-node
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-node.example
section: Server scripts
related:
  - core.server.guide-collections-command-single
  - core.server.guide-commands-entity
  - core.server.guide-commands-effects
  - core.server.guide-commands-lazy
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {})

// Handle ServerEvents.command with the callback below.
// Context, argument name.
ServerEvents.command('garden_status', event => {
	console.info(
		'Count parsed command nodes = ' + event.parseResults.context.nodes.size()
	)
})
```

## What it does

This single literal command produces one parsed node.
