---
title: "Show a message above the hotbar"
topic_id: core.server.status-message
kind: guide
folders:
  - server_scripts
examples:
  - core.server.status-message.example1
---

Save this in `kubejs/server_scripts/status-message.js`. Restart Minecraft and open a world.

## Syntax

`event.player.setStatusMessage(message)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `message` | `Text.of('Welcome to the world!')` | Text to display. |

Use `Text.of` to turn the greeting into a text component.

## Example

```javascript
// Greet the player who just joined.
PlayerEvents.loggedIn(event => {
	// Show a short message above the hotbar.
	event.player.setStatusMessage(Text.of('Welcome to the world!'))
})
```

For bold gold text with italics turned off, replace `Text.of('Welcome to the world!')` with `Text.of('Welcome to the world!').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

When a player joins, the greeting appears in the action bar above their hotbar.

## Choose who sees it

| Receiver | Where the message goes |
| --- | --- |
| `event.player` | The player who joined |
| `event.player.level` | Players in the same level |
| `event.server` | Players on the server |
| `Client` | The local player in a client script |

Each receiver delivered an action-bar message to the connected player. These checks used one player.
