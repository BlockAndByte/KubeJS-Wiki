---
title: "Detect the start of item use"
topic_id: core.server.use-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.use-item.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/use-item.js`

```javascript
// Pass the event filter and callback.
ItemEvents.rightClicked('minecraft:apple', event =>
	console.info('CORE1201 use ' + event.item.id + ' END')
)
```

## What it does

The apple listener received `event.item.id` when the player started using an apple. At that point `player.isUsingItem()` was true. Wait for the food event to track consumption. The click event exposed the held diamond hoe, the main hand and a ray trace result.
