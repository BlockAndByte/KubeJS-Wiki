---
title: "Recognize an early tag callback"
topic_id: core.server.tag-read-phases
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-read-phases.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/tag-read-phases.js`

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

Reading `getObjectIds()` on a tag during preparation returned an empty list. At that point `event.vanillaRegistry` was null. The callback ran again with the item registry available. Read the tag before checking for the registry. Returning early on an empty `getElementIds()` alone skipped the edits in the initial test. After reading the members, checking `event.vanillaRegistry` allowed the edit to run with the item registry ready. Passing a stick and a carrot together to `event.remove()` left only the apple, including after loading.
