---
title: Add a player command
topic_id: core.server.add-a-player-command
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-a-player-command.example
section: Server scripts
related:
  - core.server.add-a-public-command
  - core.server.guide-commands-exception
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Save this file in `kubejs/server_scripts/`. Run a full resource reload with `/reload` to rebuild the command list, then enter `/example_hoe` in game.

```javascript
// Handle ServerEvents.basicCommand with the callback below.
// Name, command handler.
ServerEvents.basicCommand('example_hoe', event => {
	// Get player from this event.
	const player = event.player
	if (player == null) {
		// Respond using the values below.
		event.respond(Text.of('Run this command as a player.'))
		return
	}

	if (player.inventory.add(Item.of('minecraft:diamond_hoe'))) {
		// Respond using the values below.
		event.respond(Text.of('Added one diamond hoe.'))
	} else {
		// Respond using the values below.
		event.respond(Text.of('Make room in your inventory first.'))
	}
})
```

## What it does

Gives the calling player one diamond hoe when there is room in their inventory.

On a dedicated server, the built-in basic command requires gamemaster permission. Running it from the console returns a message asking for a player.
