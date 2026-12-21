---
title: Filter a list by entity type
topic_id: core.server.guide-collections-group-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-group-type.example
section: Server scripts
related:
  - core.server.guide-collections-group-overlap
  - core.server.guide-collections-group-copy
  - core.server.guide-collections-group-distant
  - core.server.guide-collections-group-include
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The sample entities stay outside the world. The sample entities stay outside the world.

## Syntax

`group.filterType(id)` selects entities with the requested type ID. Compare the filtered size with the original list.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// X, y, z.
	const point = event.server.overworld().getBlock(0, 0, 0)
	// Create the entity used by this example.
	const chicken = point.createEntity('minecraft:chicken')
	// Create the entity used by this example.
	const cow = point.createEntity('minecraft:cow')
	// Load the EntityArrayList Java class.
	const List = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
	// Prepare a list for the test entities.
	const group = new List(2)
	group.add(chicken)
	group.add(cow)
	console.info(
		'Filter a list by entity type (group type) = ' + group.filterType('minecraft:cow').size()
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// X, y, z.
	const point = event.server.overworld().getBlock(0, 0, 0)
	// Create the entity used by this example.
	const chicken = point.createEntity('minecraft:chicken')
	// Create the entity used by this example.
	const cow = point.createEntity('minecraft:cow')
	// Load the EntityArrayList Java class.
	const List = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
	// Prepare a list for the test entities.
	const group = new List(2)
	group.add(chicken)
	group.add(cow)
	console.info(
		'Filter a list by entity type (group keep) = ' +
			(group.filterType('minecraft:chicken').size() + ' / ' + group.size())
	)
})
```

## What it does

The cow filter returns one entry. The chicken filter also returns one entry while the original list keeps both.
