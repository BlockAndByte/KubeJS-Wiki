---
title: "Read the clicked block"
topic_id: core.server.right-click-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.right-click-block.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/right-click-block.js`

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stone'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

The example reads `event.block` from the callback parameter.

## Example

```javascript
// The first argument selects the block. The function handles matching events.
BlockEvents.rightClicked('minecraft:stone', event =>
	console.info('use ' + event.block.id)
)
```

## What it does

Using oak planks against stone triggered the listener filtered to `minecraft:stone`. The clicked block was stone even though the new block was planks. The right-click event distinguished the main hand and the north face of the target block.

## Related tasks

- [Prevent placement on a click](cancel-block-click.md)
