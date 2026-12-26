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

`kubejs/server_scripts/cancel-entity-drops.js`

## Syntax

`event.cancel()`

Suppresses the drops for the current death. The test spawns and kills two pigs on server startup and cancels only the first drop event.

## Example

```javascript
// Cancel all drops for an entity.
let testStage = 0
let found = []
// The first argument selects the entity type. The function handles matching events.
EntityEvents.spawned('minecraft:item', event => {
	if (testStage > 0) found.push(testStage + ':' + event.entity.item.id)
})
// The first argument selects the entity type. The function handles matching events.
EntityEvents.drops('minecraft:pig', event => {
	if (!testStage) return
	// Check whether the drop list is still uncached.
	const untouched = event.eventDrops == null
	// Access the drops.
	const list = event.drops
	list.clear()
	// Add a hoe before deciding whether to cancel.
	event.addDrop('minecraft:diamond_hoe')
	console.info(
		'cache ' +
			[testStage, untouched, list === event.eventDrops, list.size()].join('/')
	)
	if (testStage === 1) event.cancel()
})
// Compare two pig deaths when the server starts.
ServerEvents.loaded(event => {
	for (var i = 1; i <= 2; i++) {
		var pig = event.server.overworld().createEntity('minecraft:pig')
		// Move to the given X, Y and Z coordinates. Y sets the height.
		pig.setPosition(i + 2, 80, 0)
		pig.spawn()
		testStage = i
		pig.attack(40)
		testStage = 0
	}
	console.info('found ' + found.join(','))
})
```

## What it does

Canceling `EntityEvents.drops` for a pig suppressed even the diamond hoe added to its drop list earlier in the callback. The control with the same list and no cancellation spawned exactly one hoe.
