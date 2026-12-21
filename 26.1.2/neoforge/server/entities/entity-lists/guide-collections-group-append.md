---
title: Append entities from another list
topic_id: core.server.guide-collections-group-append
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-group-append.example
section: Server scripts
related:
  - core.server.check-empty-entity-list
  - core.server.guide-collections-group-overlap
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The sample entities stay outside the world.

## Syntax

`addAllIterable(list)` appends every entry. Here `new List(group)` copies the current entries before appending them.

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
	group.addAllIterable(new List(group))
	console.info('Append entities from another list = ' + group.size())
})
```

## What it does

Appending a copy to the original two entries gives four entries, including duplicates.
