---
title: Compare the command entity and player
topic_id: core.server.guide-commands-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-entity.example
section: Server scripts
related:
  - core.server.guide-commands-undead
  - core.server.guide-collections-command-single
  - core.server.guide-commands-node
  - core.server.guide-commands-effects
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info(
		'Compare the command entity and player = ' + (event.entity == event.player)
	)
})
```

## What it does

For a player invocation, the entity and player references are equal.
