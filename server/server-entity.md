---
layout: wiki
title: "Look up a missing entity"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Store the server result in server.
	const server = event.player.getServer()
	// Store the from string result in missing.
	const missing = UUID.fromString('00000000-0000-0000-0000-000000000000')
	console.info(
		'server-entity ' +
			[server.getEntityByUUID(missing) == null, server.getEntityByNetworkID(-1) == null].join(
				' / '
			)
	)
})
```

## What it does

Both the all-zero UUID and the network ID −1 returned no entity in the test world. Check the result before calling any entity methods.
