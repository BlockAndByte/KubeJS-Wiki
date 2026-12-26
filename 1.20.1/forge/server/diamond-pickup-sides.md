---
title: "Choose where to listen for a dropped item"
topic_id: core.server.diamond-pickup-sides
kind: guide
folders:
  - server_scripts
examples:
  - core.server.diamond-pickup-sides.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/diamond-pickup-sides.js`

## Syntax

`PlayerEvents.inventoryChanged(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:diamond'` | Item whose inventory interaction triggers the listener. |
| `callback` | `event => { … }` | Runs when `PlayerEvents.inventoryChanged` fires. |

## Example

```javascript
// Choose where to listen for a dropped item.
let levels = 0,
	players = 0,
	spawns = 0,
	changed = 0,
	drops = 0,
	touches = 0,
	picks = 0
// Pass the event filter and callback.
PlayerEvents.inventoryChanged('minecraft:diamond', event => changed++)
```

## What it does

During a diamond drop and pickup, the server received `inventoryChanged`, `dropped`, `canPickUp` and `pickedUp`. The client received none of those callbacks, even though the diamond disappeared from the hand and came back. Both sides reported the spawned item entity.
