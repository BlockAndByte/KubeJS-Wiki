---
title: Look up a missing entity
topic_id: core.server.server-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-entity.example
section: Server scripts
related:
  - core.server.server-entities
  - core.server.server-players
  - core.server.server-level
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

Use `server.getEntityByUUID(uuid)` for a UUID or `server.getEntityByNetworkID(id)` for a numeric network ID.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`server.getEntityByUUID(missing)`

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get the server from the player.
	const server = event.player.server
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
