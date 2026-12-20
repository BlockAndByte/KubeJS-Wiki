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

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.smelted('minecraft:iron_ingot', event =>
	console.info('smelted ' + event.item.id)
)
```

## What it does

Filter `ItemEvents.smelted` by `minecraft:iron_ingot`. The output slot started empty. Taking the finished ingot from the furnace delivered the event and added one ingot to the inventory. The event kept both the player and the iron ingot result.
