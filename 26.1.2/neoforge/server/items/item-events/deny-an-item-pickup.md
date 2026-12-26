---
title: Deny an item pickup
topic_id: core.server.deny-an-item-pickup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.deny-an-item-pickup.example
section: Server scripts
related:
  - core.server.cancel-an-item-toss
  - core.server.first-left
  - core.server.first-right
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ItemEvents.canPickUp(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:feather'` | Item whose inventory interaction triggers the listener. |
| `callback` | `event => { … }` | Runs when `ItemEvents.canPickUp` fires. |

`event.cancel()`

`event.cancel()` Cancel this event.

## Example

```javascript
// Handle ItemEvents.canPickUp with the callback below.
// Filter, event handler.
ItemEvents.canPickUp('minecraft:feather', event => {
	// Cancel this event.
	event.cancel()
})
```

## What it does

Denies feather pickup. The control leaves stick pickup allowed.
