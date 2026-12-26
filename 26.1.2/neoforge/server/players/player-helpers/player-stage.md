---
title: Read player stages
topic_id: core.server.player-stage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-stage.example
section: Server scripts
related:
  - core.server.player-profile
  - core.server.player-speed-read
  - core.server.player-menu-ray
  - core.server.player-spawn
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

`stages.has(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example_stage'` | Identifies the entry. |

`stages.all.size()`

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`stages.getPlayer()`

`player.stages.has(id)` checks one stage. `player.stages.all.size()` counts the whole collection.

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Access the player’s stages.
	const stages = player.stages
	console.info(
		'player-stage ' +
			[stages.all.size(), stages.has('example_stage'), stages.getPlayer() == null].join(
				' / '
			)
	)
})
```

## What it does

The synthetic player had an empty stage collection and no `example_stage`. Its stage collection returned `null` for the owner. Check for a player before reading a name from this value.
