---
title: "Choose where to detect a broken block"
topic_id: core.server.mining-sides
kind: guide
folders:
  - server_scripts
examples:
  - core.server.mining-sides.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/mining-sides.js`

The counters stay in memory. The excerpt does not print or reproduce the separate client measurements.

## Syntax

`BlockEvents.leftClicked(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stone'` | Identifies the entry. |
| `callback` | `event => { … }` | Runs when `BlockEvents.leftClicked` fires. |

`BlockEvents.leftClicked(id, callback)` counts stone clicks in this server script. The other events and client observations were tested separately.

## Example

```javascript
// Choose where to detect a broken block.
let placed = 0,
	left = 0,
	broken = 0,
	tools = 0
// The first argument selects the block. The function handles matching events.
BlockEvents.leftClicked('minecraft:stone', event => left++)
```

## What it does

A player placed stone and mined it with a wooden pickaxe that had one durability point left. `BlockEvents.leftClicked` reached both sides. Only the server reported `BlockEvents.placed`, `BlockEvents.broken` and `ItemEvents.destroyed`. The client saw air after mining, and the server confirmed an empty hand.
