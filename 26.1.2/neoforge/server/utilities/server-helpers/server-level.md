---
title: Look up the Overworld
topic_id: core.server.server-level
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-level.example
section: Server scripts
related:
  - core.server.server-players
  - core.server.server-entity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

`server.getOverworld()`

`server.getLevel(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:overworld'` | Dimension whose level should be returned. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

Compare `server.getOverworld()` with `server.getLevel(id)` using the Overworld dimension ID.

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Get the server from the player.
	const server = player.server
	console.info(
		'server-level ' +
			[
				server.getOverworld().dimension,
				server.getLevel('minecraft:overworld').dimension,
				server.getName()
			].join(' / ')
	)
})
```

## What it does

The dedicated Overworld accessor and the dimension ID lookup resolved to the same level. The last value is the server name component.
