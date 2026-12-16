---
layout: wiki
title: "Add a public command"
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
```

## What it does

A player with ordinary permissions can run /audit_public_hoe to receive a diamond hoe. The command only grants an item when the invoker is a player.
