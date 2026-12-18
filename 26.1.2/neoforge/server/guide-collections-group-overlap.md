---
title: Combine entity list predicates
topic_id: core.server.guide-collections-group-overlap
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-group-overlap.example
section: Server scripts
related:
  - core.server.guide-collections-group-append
  - core.server.check-empty-entity-list
  - core.server.guide-collections-group-copy
  - core.server.guide-collections-group-type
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
	console.info(
		'Combine entity list predicates = ' +
			group.filterList([e => true, e => e == chicken]).size()
	)
})
```

## What it does

A chicken and a cow produce three entries because the chicken matches both predicates. Each matching predicate can add another entry.

| Predicates | Entries |
| --- | --- |
| Chicken and cow separately | `2` |
| No predicates | `2` |
| Chicken and always false | `1` |
| All entities and chicken | `3` |
| Two always false | `0` |
