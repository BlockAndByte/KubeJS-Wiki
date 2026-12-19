---
title: "Trigger a food event for a living entity"
topic_id: core.server.dispatch-food
kind: guide
folders:
  - server_scripts
examples:
  - core.server.dispatch-food.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/dispatch-food.js`

```javascript
// Pass the event filter and callback.
ItemEvents.foodEaten('minecraft:apple', event => {
	console.info(
		'CORE1201 apple ' +
			[event.entity.type, event.item.id, event.item.count].join('/') +
			' END'
	)
})
// Pass the event filter and callback.
ItemEvents.foodEaten('minecraft:bread', event => {
	console.info('CORE1201 unexpected bread END')
})
ServerEvents.loaded(event => {
	const pig = event.server.overworld().createEntity('minecraft:pig')
	// Pass the item and count or data.
	const apples = Item.of('minecraft:apple', 3)
	pig.foodEaten(apples)
	console.info('CORE1201 after ' + apples.count + ' END')
})
```

## What it does

Passing a stack of three apples to `pig.foodEaten(apples)` triggered the apple listener once and skipped the bread listener. All three apples remained in the stack afterward.
