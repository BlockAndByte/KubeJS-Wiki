---
title: Read the local player on login
topic_id: core.client.login
kind: guide
folders:
  - client_scripts
examples:
  - core.client.login.example
section: Client scripts
related:
  - core.client.key-events
  - core.client.logout
  - core.client.tick
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`ClientEvents.loggedIn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.loggedIn` fires. |

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Run this handler when a player logs in.
ClientEvents.loggedIn(event => {
	console.info(
		'client loggedIn ' + event.player.name.string + ' ' + event.entity.type
	)
})
```

## What it does

Prints the local player name and `minecraft:player` when the client joins.
