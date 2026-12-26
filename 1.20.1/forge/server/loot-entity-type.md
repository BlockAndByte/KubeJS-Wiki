---
title: "Check the entity in a loot context"
topic_id: core.server.loot-entity-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.loot-entity-type.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/loot-entity-type.js`

## Syntax

`ServerEvents.chestLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.chestLootTables` fires. |

## Example

```javascript
// Check the entity in a loot context.
ServerEvents.chestLootTables(event => {
	// Check the entity in a loot context.
	event.addChest('kubejs:target', table => {
		table.addPool(pool =>
			pool
				.addItem('minecraft:apple')
				// Check the entity in a loot context.
				.entityProperties('this', { type: 'minecraft:pig' })
		)
		table.addPool(pool =>
			// Check the entity in a loot context.
			pool.addItem('minecraft:carrot').entityScores('this', { harvest: 3 })
		)
		table.addPool(pool => pool.addItem('minecraft:stick').survivesExplosion())
	})
})
```

## What it does

When rolling a chest table with an entity, `entityProperties('this', {type:'minecraft:pig'})` allowed the apple for a pig and excluded it for a cow. The table and pool builders both serialized the target as `this` and the type as `minecraft:pig`.
