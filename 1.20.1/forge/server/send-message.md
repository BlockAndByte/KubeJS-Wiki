---
title: "Greet a player in chat"
topic_id: core.server.send-message
kind: guide
folders:
  - server_scripts
examples:
  - core.server.send-message.example1
---

Save this in `kubejs/server_scripts/send-message.js` and join the world after the server loads the script.

## Syntax

`player.tell(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Welcome to the world!'` | Text to display. |

`player.tell(text)` sends a message to the player who joined.

## Example

```javascript
// Greet a player in chat.
PlayerEvents.loggedIn(event => {
	// Use the player who joined.
	const player = event.player
	player.tell('Welcome to the world!')
})
```

## What it does

The joining player saw `Welcome to the world!` in chat.
