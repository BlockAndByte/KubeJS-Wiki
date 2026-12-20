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

The server listens for `title`, `icon`. The matching sender must send these messages to trigger the callbacks.

`kubejs/server_scripts/toast-title.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('title', event => {
	const p = event.player

	// Send a two-line notification.
	p.notify('Welcome', 'Look here')
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('icon', event => {
	event.player.notify(n => {
		n.text = Text.of('Diamond')
		n.setItemIcon('minecraft:diamond')
	})
})
```

## What it does

Use `player.notify('Welcome', 'Look here')` to supply a title followed by a message. The receiving client's toast measured 32 pixels high. On the local client player, supplying a title and a message also created a notification in the toast manager.
