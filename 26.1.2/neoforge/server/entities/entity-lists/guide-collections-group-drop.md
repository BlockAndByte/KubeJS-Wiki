---
title: Select item entities from a list
topic_id: core.server.guide-collections-group-drop
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-group-drop.example
section: Server scripts
related:
  - core.server.guide-collections-group-first
  - core.server.entity-search-refresh
  - core.server.guide-collections-group-players
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The sample entities stay outside the world. The sample entities stay outside the world.

## Syntax

`group.filterItems()` selects item entities from the list. The example compares lists with and without one.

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
	group.add(point.createEntity('minecraft:item'))
	console.info('Select item entities from a list (group drop) = ' + group.filterItems().size())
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
	console.info('Select item entities from a list (group items) = ' + group.filterItems().size())
})
```

## What it does

The first group includes one dropped item entity. The group with just the cow and chicken returns zero item entities.
