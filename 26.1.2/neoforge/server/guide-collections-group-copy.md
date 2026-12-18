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

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The sample entities stay outside the world.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the block result in point.
	const point = event.server.overworld().getBlock(0, 0, 0)
	// Create the entity used by this example.
	const chicken = point.createEntity('minecraft:chicken')
	// Create the entity used by this example.
	const cow = point.createEntity('minecraft:cow')
	// Load the EntityArrayList Java class.
	const List = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
	// Create the group object used below.
	const group = new List(2)
	group.add(chicken)
	group.add(cow)
	console.info('Copy an entity list = ' + new List(group).size())
})
```

## What it does

The new list contains two entries. Copying the list does not spawn the entities.
