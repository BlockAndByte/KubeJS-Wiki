---
title: Send a notification object
topic_id: core.server.player-toast-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-toast-data.example
section: Server scripts
related:
  - core.server.text-notice-colors
  - core.server.text-notice-duration
  - core.server.player-toast
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a red wool with your main hand. Read the result in the server log.

## Syntax

`player.notify(data)` takes a message object. The `duration` field is in milliseconds, so `3000` requests three seconds.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:red_wool'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

The hand check skips offhand clicks.

## Example

```javascript
// Match minecraft:red_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:red_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.notify({ text: 'Ready', duration: 3000 })
	console.info('player-toast-data ' + player.username)
})
```

## What it does

Sends a notification containing **Ready**. A duration of `3000` produced three seconds in the outgoing packet.
