---
title: Check the command player’s head slot
topic_id: core.server.guide-commands-equipment
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-equipment.example
section: Server scripts
related:
  - core.server.guide-commands-errors
  - core.server.guide-commands-block
  - core.server.guide-commands-undead
  - core.server.guide-collections-command-single
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	console.info(
		'Check the command players head slot = ' + event.player.getEquipment('head').empty
	)
})
```

## What it does

The log reports `true` when the player’s head slot is empty.
