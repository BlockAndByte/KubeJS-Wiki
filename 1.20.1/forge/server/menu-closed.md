---
title: "Detect a closed menu"
topic_id: core.server.menu-closed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.menu-closed.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/menu-closed.js`

## Syntax

`PlayerEvents.inventoryClosed(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:generic_9x3'` | Menu type that triggers the listener. |
| `callback` | `event => { … }` | Runs when `PlayerEvents.inventoryClosed` fires. |

## Example

```javascript
// Pass the event filter and callback.
PlayerEvents.inventoryClosed('minecraft:generic_9x3', event =>
	console.info('menu closed')
)
```

## What it does

A listener filtered to `minecraft:generic_9x3` ran once when the server closed the open menu. Use the chest-specific event to read the chest inventory itself.
