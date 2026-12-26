---
title: "Read a departing player"
topic_id: core.server.player-logout
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-logout.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/player-logout.js`

## Syntax

`PlayerEvents.loggedOut(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.loggedOut` fires. |

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Read a departing player.
PlayerEvents.loggedOut(event =>
	console.info('left ' + event.player.username)
)
```

## What it does

In `PlayerEvents.loggedOut`, the server received the same player name it saw at login. The server saw a single logout during shutdown.
