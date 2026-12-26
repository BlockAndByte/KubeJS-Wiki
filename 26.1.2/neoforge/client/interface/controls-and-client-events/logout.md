---
title: Read the local player on logout
topic_id: core.client.logout
kind: guide
folders:
  - client_scripts
examples:
  - core.client.logout.example
section: Client scripts
related:
  - core.client.key-events
  - core.client.login
  - core.client.tick
  - core.startup.register-key
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`ClientEvents.loggedOut(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.loggedOut` fires. |

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Run this handler when a player logs out.
ClientEvents.loggedOut(event => {
	if (!event.player) return
	console.info(
		'client loggedOut ' + event.player.name.string + ' ' + event.entity.type
	)
})
```

## What it does

The callback can run without a player during startup. The guard skips that case. Disconnecting from the test world logged the local name and `minecraft:player`.
