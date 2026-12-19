---
title: "Cancel all drops for an entity"
topic_id: core.server.cancel-entity-drops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-entity-drops.example1
---

> Use an isolated test world. This can kill entities.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/cancel-entity-drops.js`

```javascript
// Cancel all drops for an entity.
let testStage = 0
let found = []
// Pass the event filter and callback.
EntityEvents.spawned('minecraft:item', event => {
	if (testStage > 0) found.push(testStage + ':' + event.entity.item.id)
})
// Pass the event filter and callback.
EntityEvents.drops('minecraft:pig', event => {
	if (!testStage) return
	const untouched = event.eventDrops == null
	const list = event.drops
	list.clear()
	event.addDrop('minecraft:diamond_hoe')
	console.info(
		'CORE1201 cache ' +
			[testStage, untouched, list === event.eventDrops, list.size()].join('/') +
			' END'
	)
	if (testStage === 1) event.cancel()
})
ServerEvents.loaded(event => {
	for (var i = 1; i <= 2; i++) {
		var pig = event.server.overworld().createEntity('minecraft:pig')
		// Pass the x, y and z coordinates.
		pig.setPosition(i + 2, 80, 0)
		pig.spawn()
		testStage = i
		pig.attack(40)
		testStage = 0
	}
	console.info('CORE1201 found ' + found.join(',') + ' END')
})
```

## What it does

Canceling `EntityEvents.drops` for a pig suppressed even the diamond hoe added to its drop list earlier in the callback. The control with the same list and no cancellation spawned exactly one hoe.
