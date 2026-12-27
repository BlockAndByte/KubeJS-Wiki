---
title: "Send a notification with an item icon"
topic_id: core.server.toast-icon
kind: guide
folders:
  - server_scripts
examples:
  - core.server.toast-icon.example1
---

Save this in `kubejs/server_scripts/toast-icon.js`. Start the server.

The server listener requires a client packet named `icon`. Loading this script alone does not send a notification.

## Syntax

`n.setItemIcon(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond'` | Item or stack to use. |

Supply the diamond item ID in the notification callback.

## Example

```javascript
// Listen for the icon packet from a client.
NetworkEvents.dataReceived('icon',event=>{
	// Build a notification for the player who sent it.
	event.player.notify(n=>{
		n.text=Text.of('Diamond')
		n.setItemIcon('minecraft:diamond')
	})
})
```

For bold gold text with italics turned off, replace `Text.of('Diamond')` with `Text.of('Diamond').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The callback sets the text and requests a diamond icon. A client sending the `icon` packet received a 28-pixel-high notification. The check measured the toast in the queue. A notification with an item icon produced identical bytes after decoding and encoding it again. It kept the 12-pixel icon size, two-second duration and disabled text shadow.
