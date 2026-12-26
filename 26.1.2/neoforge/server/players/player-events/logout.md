---
title: Log a player leaving
topic_id: core.server.logout
kind: guide
folders:
  - server_scripts
examples:
  - core.server.logout.example
section: Server scripts
related:
  - core.server.advancement
  - core.server.login
  - core.server.player-tick
  - core.server.chest-close
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.loggedOut(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.loggedOut` fires. |

The example reads `event.entity` from the callback parameter.

## Example

```javascript
// Run this handler when a player logs out.
PlayerEvents.loggedOut(event => {
	console.info('loggedOut ' + event.entity.name.string)
})
```

## What it does

Prints the departing player’s name when the server handles the logout event. The callback was verified by passing a logout event to the KubeJS handler. Closing the integrated client immediately did not consistently produce a server log line.
