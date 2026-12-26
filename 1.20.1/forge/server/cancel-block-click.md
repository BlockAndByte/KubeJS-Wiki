---
title: "Prevent placement on a clicked block"
topic_id: core.server.cancel-block-click
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-block-click.example1
---

Save this in `kubejs/server_scripts/cancel-block-click.js` and start the server or reopen the world.

## Syntax

`BlockEvents.rightClicked(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stone'` | Identifies the entry. |
| `callback` | `event => { … }` | Runs when `BlockEvents.rightClicked` fires. |

`event.cancel()`

`BlockEvents.rightClicked(id, callback)` selects `minecraft:stone` and runs the callback for that interaction. `event.cancel()` stops it.

## Example

```javascript
// Select stone and cancel the matching event.
BlockEvents.rightClicked('minecraft:stone', event => {
	event.cancel()
})
```

## What it does

Right-clicking stone with oak planks left the stack unchanged and placed no block.
