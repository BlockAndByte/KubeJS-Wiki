---
title: "Store a loot table on a chest item"
topic_id: core.server.chest-seed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chest-seed.example1
---

Save this in `kubejs/server_scripts/chest-seed.js`. Start the server.

## Syntax

`ServerEvents.chestLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.chestLootTables` fires. |

## Example

```javascript
// Define chest loot tables.
ServerEvents.chestLootTables(event=>{
	// Pass the table ID and a callback to populate it.
	event.addChest('kubejs:nested',table=>{
		// Add a chest and specify its loot function, table ID, container type and seed.
		table.addPool(pool=>pool.addItem('minecraft:chest').addFunction({
			function:'minecraft:set_loot_table',
			name:'minecraft:chests/simple_dungeon',
			type:'minecraft:chest',
			seed:42
		}))
	})
})
```

## What it does

Rolling this table produced a chest item with the simple dungeon loot table and seed 42 in its block entity data. When a table or pool builder serialized `lootTable()`, seed 42 appeared in the generated function. A zero seed omitted the field. This checks the generated data only.

## Issues

> The shortcut `entry.lootTable('minecraft:chests/simple_dungeon', 42)` omitted the container type. Forge rejected that table with a missing type error. Supply the chest type explicitly as shown.
