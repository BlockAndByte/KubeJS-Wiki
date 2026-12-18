---
title: Add a public command
topic_id: core.server.add-a-public-command
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-a-public-command.example
section: Server scripts
related:
  - core.server.add-a-player-command
  - core.server.guide-commands-exception
  - core.server.guide-commands-errors
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('audit_public_hoe', event => {
	// Get player from this event.
	const player = event.player
	if (player != null) player.inventory.add(Item.of('minecraft:diamond_hoe'))
})
```

## What it does

A player with ordinary permissions can run /audit_public_hoe to receive a diamond hoe. The command only grants an item when the invoker is a player.
