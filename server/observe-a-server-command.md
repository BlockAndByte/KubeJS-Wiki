---
layout: wiki
title: "Observe a server command"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('audit_public_hoe', event => {
	// Get player from this event.
	const player = event.getPlayer()
	if (player != null) player.getInventory().add(Item.of('minecraft:diamond_hoe'))
})

// Handle ServerEvents.command with the callback below.
ServerEvents.command('audit_public_hoe', event => {
	// Server using the values below.
	event.server.persistentData.putString('audit_command_input', event.input)
})
```

## What it does

Records the input when /audit_public_hoe runs. The example registers the command and its listener together.

This example includes the public command. Use it on its own or add just the listener if you already installed the public command example.
