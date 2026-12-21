---
title: "Detect a tool breaking"
topic_id: core.server.tool-broken
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tool-broken.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/tool-broken.js`

## Syntax

`ItemEvents.destroyed(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:wooden_pickaxe'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `ItemEvents.destroyed` fires. |

The example reads `event.item` from the callback parameter.

## Example

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.destroyed('minecraft:wooden_pickaxe', event =>
	console.info('broken ' + event.item.id + '/' + event.hand)
)
```

## What it does

A wooden pickaxe with one use remaining broke when the player mined stone. The callback reported the original item ID and `MAIN_HAND`. The hand was empty after the break. The Forge wrapper preserved both the diamond hoe and the main hand supplied in the destruction event.
