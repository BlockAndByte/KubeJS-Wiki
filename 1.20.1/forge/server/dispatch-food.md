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

`kubejs/server_scripts/dispatch-food.js`

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.foodEaten('minecraft:apple', event => {
	console.info(
		'apple ' +
			[event.entity.type, event.item.id, event.item.count].join('/')
	)
})
// The first argument selects the item. The function handles matching events.
ItemEvents.foodEaten('minecraft:bread', event => {
	console.info('unexpected bread')
})
ServerEvents.loaded(event => {
	const pig = event.server.overworld().createEntity('minecraft:pig')
	// Build a stack from the item and the requested count.
	const apples = Item.of('minecraft:apple', 3)
	pig.foodEaten(apples)
	console.info('after ' + apples.count)
})
```

## What it does

Passing a stack of three apples to `pig.foodEaten(apples)` triggered the apple listener once and skipped the bread listener. All three apples remained in the stack afterward.
