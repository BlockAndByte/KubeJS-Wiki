---
title: "Cancel block placement"
topic_id: core.server.cancel-block-place
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-block-place.example1
---

Save this in `kubejs/server_scripts/cancel-block-place.js` and start the server or reopen the world.

## Syntax

`BlockEvents.placed(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:oak_planks'` | Identifies the entry. |
| `callback` | `event => { … }` | Runs when `BlockEvents.placed` fires. |

`event.cancel()`

`BlockEvents.placed(id, callback)` selects `minecraft:oak_planks` and runs the callback for that interaction. `event.cancel()` stops it.

## Example

```javascript
// Select oak_planks and cancel the matching event.
BlockEvents.placed('minecraft:oak_planks', event => {
	event.cancel()
})
```

## What it does

The oak planks stayed in the stack and the target space remained empty.
