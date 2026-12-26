---
title: "Stop an item from being used"
topic_id: core.server.cancel-item-use
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-item-use.example1
---

Save this in `kubejs/server_scripts/cancel-item-use.js` and start the server or reopen the world.

## Syntax

`ItemEvents.rightClicked(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:apple'` | Identifies the entry. |
| `callback` | `event => { … }` | Runs when `ItemEvents.rightClicked` fires. |

`event.cancel()`

`ItemEvents.rightClicked(id, callback)` selects `minecraft:apple` and runs the callback for that interaction. `event.cancel()` stops it.

## Example

```javascript
// Select apple and cancel the matching event.
ItemEvents.rightClicked('minecraft:apple', event => {
	event.cancel()
})
```

## What it does

A hungry player could not start eating the apple.
