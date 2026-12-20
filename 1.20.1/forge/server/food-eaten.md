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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/food-eaten.js`

```javascript
// Pass the event filter and callback.
ItemEvents.foodEaten('minecraft:apple', event =>
	console.info('CORE1201 eat ' + event.item.id + ' END')
)
```

## What it does

Filter `ItemEvents.foodEaten` by `minecraft:apple`. Finishing the apple increased hunger from 10 to 14 and left one apple from the original two. Calling `player.foodEaten` with a stack of two apples also triggered the event. The callback reported the connected player and the full stack count. That count alone does not tell you how many apples were consumed. The event kept both the player and the apple stack. Calling foodEaten with an apple on the local player returned without an exception. The check did not simulate eating or measure hunger.
