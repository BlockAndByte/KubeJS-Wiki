---
title: Read the first entity in a list
topic_id: core.server.guide-collections-group-first
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-group-first.example
section: Server scripts
related:
  - core.server.guide-collections-group-distant
  - core.server.guide-collections-group-include
  - core.server.entity-search-refresh
  - core.server.guide-collections-group-drop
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
	console.info('Read the first entity in a list = ' + group.first.type.toString())
})
```

## What it does

The chicken was added first, so the returned entity type is `minecraft:chicken`.
