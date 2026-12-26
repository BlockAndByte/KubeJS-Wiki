---
title: "Handle a chest closing"
topic_id: core.server.chest-closed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chest-closed.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/chest-closed.js`

## Syntax

`PlayerEvents.chestClosed(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.chestClosed` fires. |

The example reads `event.inventory` from the callback parameter.

## Example

```javascript
// Handle a chest closing.
PlayerEvents.chestClosed(event =>
	console.info('chest closed ' + event.inventory.containerSize)
)
```

## What it does

Calling `player.closeMenu()` on the server closed the chest. In `PlayerEvents.chestClosed`, `event.inventory.containerSize` still returned 27.
