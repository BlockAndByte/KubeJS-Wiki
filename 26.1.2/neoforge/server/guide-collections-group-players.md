---
title: Select players from an entity list
topic_id: core.server.guide-collections-group-players
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-group-players.example
section: Server scripts
related:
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
	console.info('Select players from an entity list = ' + group.filterPlayers().size())
})
```

## What it does

Neither the chicken nor the cow is a player, so the filtered size is zero.
