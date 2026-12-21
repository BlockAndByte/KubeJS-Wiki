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

## Syntax

`event.totalAdded` and `event.totalRemoved` are cumulative. Subtract the values recorded before editing.

## Example

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	// Request the food entries before checking the phase.
	const before = event.get('forge:sample_food').getObjectIds()
	if (event.vanillaRegistry == null) {
		console.info(
			'pre ' +
				[before.size(), event.invalid, event.getElementIds().size()].join('/')
		)
		return
	}
	// Record the initial addition count.
	const start = event.totalAdded
	// Record the initial removal count.
	const removed = event.totalRemoved
	// Select the food tag to edit.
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
// Check final apple membership.
ServerEvents.loaded(event => {
	console.info(
		'final ' + Item.of('minecraft:apple').hasTag('forge:sample_food')
	)
})
```

## What it does

Read `event.totalAdded` and `event.totalRemoved` before and after the edit. Three additions and one successful removal raised the counts by three and one. Removing an absent item had no effect. Clearing the remaining two entries raised the removal count to three.
