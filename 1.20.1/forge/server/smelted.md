---
title: "Detect a collected furnace result"
topic_id: core.server.smelted
kind: guide
folders:
  - server_scripts
examples:
  - core.server.smelted.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/smelted.js`

## Syntax

`ItemEvents.smelted(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:iron_ingot'` | Item produced by the recipe that triggers this listener. |
| `callback` | `event => { … }` | Runs when `ItemEvents.smelted` fires. |

The example reads `event.item` from the callback parameter.

## Example

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.smelted('minecraft:iron_ingot', event =>
	console.info('smelted ' + event.item.id)
)
```

## What it does

Take the finished iron ingot from the furnace to trigger the listener. It logs `smelted minecraft:iron_ingot`. The output slot started empty and the inventory gained one ingot.
