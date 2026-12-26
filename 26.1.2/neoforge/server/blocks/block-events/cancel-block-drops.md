---
title: Cancel block drops
topic_id: core.server.cancel-block-drops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-block-drops.example
section: Server scripts
related:
  - core.server.cancel-a-block-left-click
  - core.server.change-drops
  - core.server.pick-block
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`BlockEvents.drops(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stone'` | Block whose drops reach this listener. |
| `callback` | `event => { … }` | Runs when `BlockEvents.drops` fires. |

`event.cancel()`

`event.cancel()` Cancel this event.

## Example

```javascript
// Handle BlockEvents.drops with the callback below.
// Filter, event handler.
BlockEvents.drops('minecraft:stone', event => {
	// Cancel this event.
	event.cancel()
})
```

## What it does

Cancels the stone drop event. The dirt drop event remains uncancelled.
