---
title: "Choose where to listen for chest menus"
topic_id: core.server.chest-menu-sides
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chest-menu-sides.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/chest-menu-sides.js`

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:chest'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

## Example

```javascript
// Choose where to listen for chest menus.
let opens = 0,
	closes = 0,
	chests = 0,
	shuts = 0,
	clicks = 0
// The first argument selects the block. The function handles matching events.
BlockEvents.rightClicked('minecraft:chest', event => clicks++)
```

## What it does

The same right-click on a chest reached `BlockEvents.rightClicked` on both sides. The client displayed 63 slots. The server received one callback each from `inventoryOpened`, `chestOpened`, `inventoryClosed` and `chestClosed`. The client received none of these four callbacks.
