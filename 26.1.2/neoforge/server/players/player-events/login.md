---
title: Log a player joining
topic_id: core.server.login
kind: guide
folders:
  - server_scripts
examples:
  - core.server.login.example
section: Server scripts
related:
  - core.server.stage-removed
  - core.server.advancement
  - core.server.logout
  - core.server.player-tick
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.loggedIn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.loggedIn` fires. |

Receives the login event for the player who joined.

The example reads `event.entity` from the callback parameter.

## Example

```javascript
// Run this handler when a player logs in.
PlayerEvents.loggedIn(event => {
	console.info('loggedIn ' + event.entity.name.string)
})
```

## What it does

The server logs the joining player’s name.
