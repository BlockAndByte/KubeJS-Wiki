---
title: Change the pick block result
topic_id: core.server.pick-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.pick-block.example
section: Server scripts
related:
  - core.server.cancel-block-drops
  - core.server.change-drops
  - core.server.detector-off
  - core.server.detector-on
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`BlockEvents.picked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stone'` | Block that the event must involve. |
| `callback` | `event => { … }` | Runs when `BlockEvents.picked` fires. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |

`event.exit(Item.of('minecraft:diamond_hoe'))` Returns a diamond hoe as the pick-block result.

## Example

```javascript
// Handle BlockEvents.picked with the callback below.
// Filter, event handler.
BlockEvents.picked('minecraft:stone', event => {
	// Exit using the values below.
	event.exit(Item.of('minecraft:diamond_hoe'))
})
```

## What it does

Returns a diamond hoe stack when KubeJS handles a pick request for stone. A dirt request receives no override. This changes the pick result without changing block drops.
