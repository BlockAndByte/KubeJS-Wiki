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

## Syntax

`ItemEvents.foodEaten(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:apple'` | Food that triggers the handler. |
| `callback` | `event => { … }` | Runs when `ItemEvents.foodEaten` fires. |

`pig.foodEaten(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `apples` | Item stack to use. |

`pig.foodEaten(stack)` dispatches an eating event directly. This checks the listener without an ordinary feeding interaction.

## Example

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
// Trigger the apple event after loading.
ServerEvents.loaded(event => {
	// Prepare a pig without spawning it.
	const pig = event.server.overworld().createEntity('minecraft:pig')
	// Build a stack from the item and the requested count.
	const apples = Item.of('minecraft:apple', 3)
	pig.foodEaten(apples)
	console.info('after ' + apples.count)
})
```

## What it does

Passing a stack of three apples to `pig.foodEaten(apples)` triggered the apple listener once and skipped the bread listener. All three apples remained in the stack afterward.
