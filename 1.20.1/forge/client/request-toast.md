---
title: "Request a notification from the server"
topic_id: core.client.request-toast
kind: guide
folders:
  - client_scripts
examples:
  - core.client.request-toast.example1
---

Save this in `kubejs/client_scripts/request-toast.js`. Restart Minecraft.

Install the [server notification script](../server/notification-colors.md) alongside the client script.

## Syntax

`Client.player.sendData(sendData)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `sendData` | `'toast'` | Message channel shared with the receiver. |

Use the message ID handled by the linked server script.

## Example

```javascript
// Start the counter at zero.
let t=0
// Check for a loaded player and level on each client tick.
ClientEvents.tick(event=>{
	if(!Client.player||!Client.level)return
	t++
	// Send the request only on the thirtieth active tick.
	if(t===30){
		// Use the message ID expected by the server.
		Client.player.sendData('toast')
	}
})
```

## What it does

This script counts ticks while both the player and level are available. It sends the `toast` message once when the counter reaches 30. The server sends the colored notification to that player.
