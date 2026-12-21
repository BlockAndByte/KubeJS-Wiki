---
title: Copy an entity list
topic_id: core.server.guide-collections-group-copy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-group-copy.example
section: Server scripts
related:
  - core.server.check-empty-entity-list
  - core.server.guide-collections-group-overlap
  - core.server.guide-collections-group-type
  - core.server.guide-collections-group-distant
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The sample entities stay outside the world.

## Syntax

`new List(group)` copies the entries into another list. `new List(2)` creates the starting list before the two animals are added.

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
	console.info('Copy an entity list = ' + new List(group).size())
})
```

## What it does

The new list contains two entries. Copying the list does not spawn the entities.
