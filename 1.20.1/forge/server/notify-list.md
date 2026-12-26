---
title: "Greet everyone online"
topic_id: core.server.notify-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.notify-list.example1
---

Save this in `kubejs/server_scripts/notify-list.js` and join the world after the server loads the script.

## Syntax

`players.tell(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Group welcome!'` | Text to display. |

`event.server.players.tell(text)` sends one chat message to the connected players.

## Example

```javascript
// Announce a player joining to everyone online.
PlayerEvents.loggedIn(event => {
	// Select the connected players.
	const players = event.server.players
	players.tell('Group welcome!')
})
```

## What it does

The connected player received `Group welcome!` as a chat message.
