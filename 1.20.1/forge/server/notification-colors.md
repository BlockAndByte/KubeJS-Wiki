---
title: "Choose notification colors"
topic_id: core.server.notification-colors
kind: guide
folders:
  - server_scripts
examples:
  - core.server.notification-colors.example1
---

Save this in `kubejs/server_scripts/notification-colors.js`. Start the server.

## Syntax

`NetworkEvents.dataReceived(channel, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'toast'` | The message name that the sender and receiver must share. |
| `callback` | `event => { … }` | Handles a message on the named channel. |

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Handle a toast message from the client and receive the sender in the event.
NetworkEvents.dataReceived('toast',event=>{
	// Build the notification for the player who sent the message.
	event.player.notify(n=>{
		// Set the label beside the icon.
		n.text=Text.of('Tools')
		// Use a diamond hoe for the icon.
		n.setItemIcon(Item.of('minecraft:diamond_hoe'))
		// Request eight seconds on screen.
		n.duration=Duration.ofSeconds(8)
		// Disable the text shadow.
		n.textShadow=false
		// Fill the inside with green.
		n.backgroundColor=Color.of(0x12ed34)
		// Set the inner border to red.
		n.borderColor=Color.of(0xf22311)
		// Set the outer edge to blue.
		n.outlineColor=Color.of(0x1d2bfc)
	})
})
```

For bold gold text with italics turned off, replace `Text.of('Tools')` with `Text.of('Tools').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The server sent a notification to a separate Forge client. The client rendered a blue outline, a red border and a green background with the exact RGB values in the script. The notification was 28 units tall. Install the [matching client script](../client/request-toast.html) to request the notification.
