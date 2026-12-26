---
title: "Prevent a block from breaking"
topic_id: core.server.cancel-block-break
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-block-break.example1
---

Save this in `kubejs/server_scripts/cancel-block-break.js` and start the server or reopen the world.

## Syntax

`BlockEvents.broken(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:oak_planks'` | Identifies the entry. |
| `callback` | `event => { … }` | Runs when `BlockEvents.broken` fires. |

`event.cancel()`

`BlockEvents.broken(id, callback)` selects `minecraft:oak_planks` and runs the callback for that interaction. `event.cancel()` stops it.

## Example

```javascript
// Select oak_planks and cancel the matching event.
BlockEvents.broken('minecraft:oak_planks', event => {
	event.cancel()
})
```

## What it does

The oak planks stayed in place after the break attempt.
