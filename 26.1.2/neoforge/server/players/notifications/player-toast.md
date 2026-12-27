---
title: "Send a player notification"
topic_id: core.server.player-toast
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-toast.example
section: Server scripts
related:
  - core.server.text-notice-duration
---

Choose the form that fits your script. Run the examples separately.

## Pass a title and a message

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an orange wool with your main hand. Read the result in the server log.

### Syntax

`player.notify(title, body)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `Text.of('Garden')` | Title displayed to the player. |
| `body` | `Text.of('Ready')` | Message displayed below the notification title. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:orange_wool'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.notify(title, body)` takes two text components. This form uses the default duration.

The hand check skips offhand clicks.

### Example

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

For bold gold text with italics turned off, replace `Text.of('Garden')` with `Text.of('Garden').gold().bold().italic(false)`. Keep any following calls on the same component.

### What it does

The server sent a notification containing **Garden** and **Ready**. The default duration in the packet was five seconds.

## Send a notification object

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a red wool with your main hand. Read the result in the server log.

### Syntax

`player.notify(data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `data` | `{ text: 'Ready', duration: 3000 }` | Notification settings to send to the player. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:red_wool'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.notify(data)` takes a message object. The `duration` field is in milliseconds, so `3000` requests three seconds.

The hand check skips offhand clicks.

### Example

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

### What it does

Sends a notification containing **Ready**. A duration of `3000` produced three seconds in the outgoing packet.
