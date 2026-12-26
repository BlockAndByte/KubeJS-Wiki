---
title: "Count menu slots"
topic_id: core.server.menu-opened
kind: guide
folders:
  - server_scripts
examples:
  - core.server.menu-opened.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/menu-opened.js`

## Syntax

`PlayerEvents.inventoryOpened(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:generic_9x3'` | Menu type that triggers the listener. |
| `callback` | `event => { … }` | Runs when `PlayerEvents.inventoryOpened` fires. |

`event.inventoryContainer.slots.size()`

## Example

```javascript
// Pass the event filter and callback.
PlayerEvents.inventoryOpened('minecraft:generic_9x3', event =>
	console.info('menu opened ' + event.inventoryContainer.slots.size())
)
```

## What it does

The `minecraft:generic_9x3` menu exposed 63 slots via `event.inventoryContainer.slots.size()`. The client and server agreed. The total includes the player inventory. The inventory event returned the same menu that the chest used.
