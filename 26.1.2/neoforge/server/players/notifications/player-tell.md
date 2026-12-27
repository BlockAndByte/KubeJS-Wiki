---
title: Send a chat message
topic_id: core.server.player-tell
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-tell.example
section: Server scripts
related:
  - core.server.player-message
  - core.server.player-toast
  - core.server.text-notice-duration
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a green wool with your main hand. Read the result in the server log.

## Syntax

`player.tell(component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `component` | `Text.of('Garden ready')` | Message component to deliver to the player. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:green_wool'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.tell(component)` sends the component to the clicking player.

The hand check skips offhand clicks.

## Example

```javascript
// Match minecraft:green_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:green_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.tell(Text.of('Garden ready'))
	console.info('player-tell ' + player.username)
})
```

For bold gold text with italics turned off, replace `Text.of('Garden ready')` with `Text.of('Garden ready').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Sends **Garden ready** to the player’s system message handler and prints the player name.
