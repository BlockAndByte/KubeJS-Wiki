---
title: "Detect food consumption"
topic_id: core.server.food-eaten
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-eaten.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/food-eaten.js`

## Syntax

`ItemEvents.foodEaten(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:apple'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `ItemEvents.foodEaten` fires. |

The example reads `event.item` from the callback parameter.

## Example

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.foodEaten('minecraft:apple', event =>
	console.info('eat ' + event.item.id)
)
```

## What it does

Filter `ItemEvents.foodEaten` by `minecraft:apple`. Finishing the apple increased hunger from 10 to 14 and left one apple from the original two. Calling `player.foodEaten` with a stack of two apples also triggered the event. The callback reported the connected player and the full stack count. That count alone does not tell you how many apples were consumed. The event kept both the player and the apple stack. Calling foodEaten with an apple on the local player returned without an exception. The check did not simulate eating or measure hunger.
