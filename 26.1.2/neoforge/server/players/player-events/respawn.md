---
title: Inspect a player respawn
topic_id: core.server.respawn
kind: guide
folders:
  - server_scripts
examples:
  - core.server.respawn.example
section: Server scripts
related:
  - core.server.decorate-chat
  - core.server.clone
  - core.server.stage-added
  - core.server.stage-removed
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.respawned(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.respawned` fires. |

Read `event.endConquered` inside `PlayerEvents.respawned`. The example logs the flag alongside the respawning player’s name.

## Example

```javascript
// Handle PlayerEvents.respawned with the callback below.
PlayerEvents.respawned(event => {
	console.info(
		'respawned ' + event.entity.name.string + ' end=' + event.endConquered
	)
})
```

## What it does

A respawn following death logged `end=false`.
