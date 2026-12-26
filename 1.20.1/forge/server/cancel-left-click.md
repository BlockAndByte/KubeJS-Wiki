---
title: "Stop a left-click from breaking stone"
topic_id: core.server.cancel-left-click
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-left-click.example1
---

Save this in `kubejs/server_scripts/cancel-left-click.js` and start the server or reopen the world.

## Syntax

`BlockEvents.leftClicked(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stone'` | Identifies the entry. |
| `callback` | `event => { … }` | Runs when `BlockEvents.leftClicked` fires. |

`event.cancel()`

`BlockEvents.leftClicked(id, callback)` selects `minecraft:stone` and runs the callback for that interaction. `event.cancel()` stops it.

## Example

```javascript
// Select stone and cancel the matching event.
BlockEvents.leftClicked('minecraft:stone', event => {
	event.cancel()
})
```

## What it does

Left-clicking stone in creative mode left the block intact.
