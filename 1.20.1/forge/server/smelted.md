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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/smelted.js`

```javascript
// Pass the event filter and callback.
ItemEvents.smelted('minecraft:iron_ingot', event =>
	console.info('CORE1201 smelted ' + event.item.id + ' END')
)
```

## What it does

Filter `ItemEvents.smelted` by `minecraft:iron_ingot`. The output slot started empty. Taking the finished ingot from the furnace delivered the event and added one ingot to the inventory. The event kept both the player and the iron ingot result.
