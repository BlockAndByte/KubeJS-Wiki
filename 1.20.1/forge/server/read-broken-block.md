---
title: "Read a block after breaking it"
topic_id: core.server.read-broken-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-broken-block.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/read-broken-block.js`

## Syntax

`BlockEvents.broken(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_planks'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `BlockEvents.broken` fires. |

The example reads `event.block` from the callback parameter.

## Example

```javascript
// The first argument selects the block. The function handles matching events.
BlockEvents.broken('minecraft:oak_planks', event =>
	console.info('broken ' + event.block.id)
)
```

## What it does

In the break callback, `event.block.id` identified the oak planks. A new `level.getBlock(0, 80, 0).id` lookup after destruction returned air. Setting the XP on a constructed break event changed both the event and its backing value from 2 to 7. This checks the value before any orbs spawn.

## Issues

> A block reference read before the break still reported planks afterward. Fetch the position again before deciding whether the space is empty.
