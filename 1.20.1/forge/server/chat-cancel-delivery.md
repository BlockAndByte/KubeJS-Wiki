---
title: "Stop a chat message from reaching the client"
topic_id: core.server.chat-cancel-delivery
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chat-cancel-delivery.example1
---

Save this in `kubejs/server_scripts/chat-cancel-delivery.js`. Start the server.

## Syntax

`PlayerEvents.chat(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.chat` fires. |

`event.cancel()`

`event.cancel()` Cancel only this exact message.

## Example

```javascript
// Inspect player chat before delivery.
PlayerEvents.chat(event=>{
	if(event.message==='Hidden seed'){
		// Cancel only this exact message.
		event.cancel()
	}
})
```

## What it does

The client received a separate control message. The exact message Hidden seed was canceled before delivery.
