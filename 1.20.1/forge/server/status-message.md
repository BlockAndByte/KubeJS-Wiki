---
title: "Show a message above the hotbar"
topic_id: core.server.status-message
kind: guide
folders:
  - server_scripts
examples:
  - core.server.status-message.example1
---

Save this in `kubejs/server_scripts/status-message.js` and join the world after the server loads the script.

## Syntax

`player.setStatusMessage(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Ready to explore!'` | Text to display. |

`player.setStatusMessage(text)` displays a short message above the hotbar.

## Example

```javascript
// Show a message above the hotbar.
PlayerEvents.loggedIn(event => {
	// Use the player who joined.
	const player = event.player
	player.setStatusMessage('Ready to explore!')
})
```

## What it does

The client received `Ready to explore!` as an overlay above the hotbar.
