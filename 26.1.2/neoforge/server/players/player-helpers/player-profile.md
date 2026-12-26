---
title: Read a player profile
topic_id: core.server.player-profile
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-profile.example
section: Server scripts
related:
  - core.server.world-players
  - core.server.player-speed-read
  - core.server.player-stage
  - core.server.player-menu-ray
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

`player.profile.name()`

Compare `player.username` with the optional profile name and the plain text of the name and display name components.

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	console.info(
		'player-profile ' +
			[
				player.username,
				player.profile.name(),
				player.name.string,
				player.displayName.string
			].join(' / ')
	)
})
```

## What it does

Logs the username, optional profile name, plain name and display name for the player who clicked. The profile accessor returned an optional value.
