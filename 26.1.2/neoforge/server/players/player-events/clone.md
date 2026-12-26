---
title: Inspect a player clone
topic_id: core.server.clone
kind: guide
folders:
  - server_scripts
examples:
  - core.server.clone.example
section: Server scripts
related:
  - core.server.chat
  - core.server.decorate-chat
  - core.server.respawn
  - core.server.stage-added
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.cloned(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.cloned` fires. |

`PlayerEvents.cloned(callback)` exposes the previous player as `event.oldPlayer` and the replacement as `event.entity`. Read `event.keepData` for the transfer flag.

## Example

```javascript
// Handle PlayerEvents.cloned with the callback below.
PlayerEvents.cloned(event => {
	console.info(
		'cloned ' +
			event.oldPlayer.name.string +
			' to ' +
			event.entity.name.string +
			' keep=' +
			event.keepData
	)
})
```

## What it does

Logs the old and replacement player names and the keep-data flag. In the death test the names matched and `keep` was `false`.
