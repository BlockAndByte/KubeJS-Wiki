---
title: "Count changes to an item tag"
topic_id: core.server.tag-counters
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-counters.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/tag-counters.js`

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	const before = event.get('forge:sample_food').getObjectIds()
	if (event.vanillaRegistry == null) {
		console.info(
			'pre ' +
				[before.size(), event.invalid, event.getElementIds().size()].join('/')
		)
		return
	}
	const start = event.totalAdded
	const removed = event.totalRemoved
	const tag = event.get('forge:sample_food')
	tag.add(['minecraft:apple', 'minecraft:carrot', 'minecraft:stick'])
	tag.remove('minecraft:stick')
	tag.remove('minecraft:coal')
	console.info(
		'count ' +
			[
				tag.event === event,
				event.vanillaRegistry.key().location(),
				event.totalAdded - start,
				event.totalRemoved - removed
			].join('/')
	)
	tag.removeAll()
	console.info(
		'clear ' +
			[
				event.totalAdded - start,
				event.totalRemoved - removed,
				tag.getObjectIds().size()
			].join('/')
	)
})
ServerEvents.loaded(event => {
	console.info(
		'final ' + Item.of('minecraft:apple').hasTag('forge:sample_food')
	)
})
```

## What it does

Read `event.totalAdded` and `event.totalRemoved` before and after the edit. Three additions and one successful removal raised the counts by three and one. Removing an absent item had no effect. Clearing the remaining two entries raised the removal count to three.
