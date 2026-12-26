---
title: Cancel an item toss
topic_id: core.server.cancel-an-item-toss
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-an-item-toss.example
section: Server scripts
related:
  - core.server.deny-an-item-pickup
  - core.server.first-left
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

The player loses the stick. Cancelling the toss prevents the ground item from appearing after the stick has left the inventory.

## Syntax

`ItemEvents.dropped(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stick'` | Item whose inventory interaction triggers the listener. |
| `callback` | `event => { … }` | Runs when `ItemEvents.dropped` fires. |

`event.cancel()`

`event.cancel()` Cancel this event.

## Example

```javascript
// Handle ItemEvents.dropped with the callback below.
// Filter, event handler.
ItemEvents.dropped('minecraft:stick', event => {
	// Cancel this event.
	event.cancel()
})
```

## What it does

Stops a tossed stick from spawning on the ground. Minecraft removes the stick from the selected slot before it calls the event, so the canceled toss still consumes the stick. A tossed feather spawns normally.
