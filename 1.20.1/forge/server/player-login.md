---
title: "Read a joining player"
topic_id: core.server.player-login
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-login.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/player-login.js`

## Syntax

`PlayerEvents.loggedIn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.loggedIn` fires. |

Receives the login event for the player who joined.

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Read a joining player.
PlayerEvents.loggedIn(event => {
	console.info('join ' + event.player.username)
})
```

## What it does

In `PlayerEvents.loggedIn`, `event.player.username` returned the name of the player entering the integrated server.
