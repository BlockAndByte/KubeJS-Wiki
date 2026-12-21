---
title: Refresh an entity search after removal
topic_id: core.server.entity-search-refresh
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-search-refresh.example
section: Server scripts
related:
  - core.server.guide-collections-group-include
  - core.server.guide-collections-group-first
  - core.server.guide-collections-group-drop
  - core.server.guide-collections-group-players
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log. Leave room above the block for a temporary chicken.

## Syntax

Read `level.mcEntities` for the live collection. Repeat `getEntitiesWithin(area)` after discarding an entity to refresh the search results.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`level.createEntity('minecraft:cow')` Create a cow without adding it to the level.

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Use the level containing the clicked block.
	const level = event.level
	// Load the bounding box class.
	const Box = Java.loadClass('net.minecraft.world.phys.AABB')
	// Choose the space above the block.
	const pos = event.block.pos.above()
	// Center the search east to west.
	const x = pos.x+0.5
	// Use the base height of the space.
	const y = pos.y
	// Center the search north to south.
	const z = pos.z+0.5
	// Include the spawn position.
	// X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	const area = new Box(x-1,y-1,z-1,x+1,y+2,z+1)
	// Place a second box outside the spawn area.
	// X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	const other = new Box(x+5,y-1,z-1,x+6,y+2,z+1)
	let mob = null
	// Create a cow without adding it to the level.
	const detached = level.createEntity('minecraft:cow')
	try {
		// X, y, z.
		detached.setPos(x,y,z)
		// Type, callback.
		level.spawnEntity('minecraft:chicken', e => {
			mob = e
			// X, y, z.
			e.setPos(x,y,z)
		})
		let live = level.mcEntities
		console.info('RESULT levelsearch.loaded ' + [live.contains(mob),live.contains(detached)].join('/'))
		console.info('RESULT levelsearch.area ' + [level.getEntitiesWithin(area).contains(mob),level.getEntitiesWithin(area).contains(detached),level.getEntitiesWithin(other).contains(mob)].join('/'))
		let boxed = level.getEntitiesWithin(area)
		console.info('RESULT levelsearch.uuid ' + (level.getEntityByUUID(mob.uuid) === mob))
		mob.discard()
		console.info('RESULT levelsearch.retained ' + [boxed.contains(mob),level.getEntityByUUID(mob.uuid) == null].join('/'))
		console.info('RESULT levelsearch.removed ' + [level.mcEntities.contains(mob),level.getEntitiesWithin(area).contains(mob),live.contains(mob)].join('/'))
	} finally {
		if (mob != null && !mob.removed) mob.discard()
		detached.discard()
	}
	console.info('RESULT levelsearch.cleanup ' + [mob.removed,detached.removed].join('/'))
})
```

## What it does

The live entity list includes the chicken and excludes the detached cow. Only the nearby box finds the chicken. After removal, the live list and UUID lookup lose the chicken, but the saved area result retains it. Query the area again to see current entities.
