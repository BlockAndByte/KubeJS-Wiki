---
title: "Prevent an animal from being fed"
topic_id: core.server.cancel-feeding
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-feeding.example1
---

Save this in `kubejs/server_scripts/cancel-feeding.js` and start the server or reopen the world.

## Syntax

`ItemEvents.entityInteracted(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:wheat'` | Identifies the entry. |
| `callback` | `event => { … }` | Runs when `ItemEvents.entityInteracted` fires. |

`event.cancel()`

`ItemEvents.entityInteracted(id, callback)` selects `minecraft:wheat` and runs the callback for that interaction. `event.cancel()` stops it.

## Example

```javascript
// Select wheat and cancel the matching event.
ItemEvents.entityInteracted('minecraft:wheat', event => {
	event.cancel()
})
```

## What it does

The cow stayed out of love mode and the player kept both pieces of wheat.
