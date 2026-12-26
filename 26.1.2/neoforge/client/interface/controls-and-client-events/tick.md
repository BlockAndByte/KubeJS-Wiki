---
title: Read the player every 100 client ticks
topic_id: core.client.tick
kind: guide
folders:
  - client_scripts
examples:
  - core.client.tick.example
section: Client scripts
related:
  - core.client.login
  - core.client.logout
  - core.startup.register-key
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`ClientEvents.tick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.tick` fires. |

Runs on each client tick.

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Run this handler on each matching game tick.
ClientEvents.tick(event => {
	if (!event.player || event.player.tickCount % 100 !== 0) return
	console.info(
		'client tick ' + event.player.name.string + ' ' + event.entity.type
	)
})
```

## What it does

Checks that the local player exists before reading the tick count. Logs the name and entity type at multiples of 100.
