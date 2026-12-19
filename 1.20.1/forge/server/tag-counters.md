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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/tag-counters.js`

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	const before = event.get('forge:sample_food').getObjectIds()
	if (event.vanillaRegistry == null) {
		console.info(
			'CORE1201 pre ' +
				[before.size(), event.invalid, event.getElementIds().size()].join('/') +
				' END'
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
		'CORE1201 count ' +
			[
				tag.event === event,
				event.vanillaRegistry.key().location(),
				event.totalAdded - start,
				event.totalRemoved - removed
			].join('/') +
			' END'
	)
	tag.removeAll()
	console.info(
		'CORE1201 clear ' +
			[
				event.totalAdded - start,
				event.totalRemoved - removed,
				tag.getObjectIds().size()
			].join('/') +
			' END'
	)
})
ServerEvents.loaded(event => {
	console.info(
		'CORE1201 final ' + Item.of('minecraft:apple').hasTag('forge:sample_food') + ' END'
	)
})
```

## What it does

Read `event.totalAdded` and `event.totalRemoved` before and after the edit. Three additions and one successful removal raised the counts by three and one. Removing an absent item had no effect. Clearing the remaining two entries raised the removal count to three.
