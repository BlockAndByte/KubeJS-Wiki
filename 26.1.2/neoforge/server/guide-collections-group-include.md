---
title: Filter entities with a predicate
topic_id: core.server.guide-collections-group-include
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-group-include.example
section: Server scripts
related:
  - core.server.guide-collections-group-type
  - core.server.guide-collections-group-distant
  - core.server.guide-collections-group-first
  - core.server.entity-search-refresh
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
	console.info('Filter entities with a predicate = ' + group.filter(e => e == chicken).size())
})
```

## What it does

The comparison keeps just the original chicken reference. The filtered list contains one entry.
