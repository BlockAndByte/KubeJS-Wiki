---
title: Check the local-player flag
topic_id: core.server.player-self
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-self.example
section: Server scripts
related:
  - core.server.player-sight
  - core.server.player-type
  - core.server.player-spawn-check
  - core.server.lookup-normalized-name
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a light blue concrete with your main hand. Read the result in the server log.

## Syntax

`player.isSelf()`

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:light_blue_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

`player.isSelf()` checks whether this is the local player. The example runs on the server.

## Example

```javascript
// Match minecraft:light_blue_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:light_blue_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	console.info('player-self ' + player.isSelf())
})
```

## What it does

The local-player check returned `false` for the test player on the server.
