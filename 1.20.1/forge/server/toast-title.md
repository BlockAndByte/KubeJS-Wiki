---
title: "Send a two-line notification"
topic_id: core.server.toast-title
kind: guide
folders:
  - server_scripts
examples:
  - core.server.toast-title.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('title')` once from a client tick handler. The test sent `icon` 35 ticks after `title`.

`kubejs/server_scripts/toast-title.js`

The server listener requires a client packet named `title`. Loading this script alone does not send a notification.

## Syntax

`p.notify(title, message)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `'Welcome'` | Title displayed to the player. |
| `message` | `'Look here'` | Text to display. |

`event.player.notify(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `n => { … }` | Configures the notification sent to the player. |

Supply the title first and the body second.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('title', event => {
	// Read the player who sent the title request.
	const p = event.player

	// Send a two-line notification.
	p.notify('Welcome', 'Look here')
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('icon', event => {
	event.player.notify(n => {
		n.text = Text.of('Diamond')
		n.setItemIcon('minecraft:diamond')
	})
})
```

For bold gold text with italics turned off, replace `Text.of('Diamond')` with `Text.of('Diamond').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Use `player.notify('Welcome', 'Look here')` to supply a title followed by a message. The receiving client's toast measured 32 pixels high. On the local client player, supplying a title and a message also created a notification in the toast manager.
