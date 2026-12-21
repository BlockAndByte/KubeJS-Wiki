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

`kubejs/server_scripts/tag-read-phases.js`

## Syntax

`event.vanillaRegistry` can be null during preparation. The example reads the tag first and defers edits until the registry is present.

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

Reading `getObjectIds()` on a tag during preparation returned an empty list. At that point `event.vanillaRegistry` was null. The callback ran again with the item registry available. Read the tag before checking for the registry. Returning early on an empty `getElementIds()` alone skipped the edits in the initial test. After reading the members, checking `event.vanillaRegistry` allowed the edit to run with the item registry ready. Passing a stick and a carrot together to `event.remove()` left only the apple, including after loading.
