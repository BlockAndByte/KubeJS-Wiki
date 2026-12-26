---
title: "Greet a player"
topic_id: core.server.player-login
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-login.example1
---

Save this in `kubejs/server_scripts/player-logged-in.js`. Restart Minecraft and open a world.

## Syntax

`PlayerEvents.loggedIn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.loggedIn` fires. |

The callback receives the login event. `event.player` identifies the player who joined.

## Example

```javascript
// Greet the player who joined the world.
PlayerEvents.loggedIn(event => {
	event.player.tell('Hello!')
})
```

## What it does

The joining player receives `Hello!` in chat.
