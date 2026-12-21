---
title: Send a player notification
topic_id: core.server.player-toast
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-toast.example
section: Server scripts
related:
  - core.server.text-notice-duration
  - core.server.player-toast-data
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an orange wool with your main hand. Read the result in the server log.

## Syntax

`player.notify(title, body)` takes two text components. This form uses the default duration.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:orange_wool'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

The hand check skips offhand clicks.

## Example

```javascript
// Match minecraft:orange_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:orange_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Title, message.
	player.notify(Text.of('Garden'), Text.of('Ready'))
	console.info('player-toast ' + player.username)
})
```

## What it does

The server sent a notification containing **Garden** and **Ready**. The default duration in the packet was five seconds.
