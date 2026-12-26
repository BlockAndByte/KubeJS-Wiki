---
title: "Clear a loot table's pools"
topic_id: core.server.clear-loot-pools
kind: guide
folders:
  - server_scripts
examples:
  - core.server.clear-loot-pools.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/clear-loot-pools.js`

## Syntax

`ServerEvents.chestLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.chestLootTables` fires. |

`table.clearPools()`

## Example

```javascript
// Clear a loot table's pools.
ServerEvents.chestLootTables(event => {
	// Clear a loot table's pools.
	event.addChest('kubejs:garden', table => {
		table.addPool(pool => pool.addItem('minecraft:potato'))
		table.addFunction({ function: 'minecraft:set_count', count: 12 })
		table.addCondition({ condition: 'minecraft:random_chance', chance: 0 })
		table.clearPools()
		table.clearFunctions()
		table.clearConditions()
		// Inspect the cleared table.
		const clean = table.toJson()
		console.info(
			'clean ' +
				[clean.has('pools'), clean.has('functions'), clean.has('conditions')].join(
					'/'
				)
		)
		table.addPool(pool => {
			pool.addEntry({ type: 'minecraft:item', name: 'minecraft:apple' })
				.weight(4)
				.quality(2)
				.addCondition({ condition: 'minecraft:random_chance', chance: 1 })
				.addFunction({ function: 'minecraft:set_count', count: 2 })
			pool.addFunction({ function: 'minecraft:set_count', count: 3, add: true })
		})
		table.addPool(pool =>
			pool
				.addItem('minecraft:carrot')
				.addCondition({ condition: 'minecraft:random_chance', chance: 0 })
		)
		table.addFunction({ function: 'minecraft:set_count', count: 4, add: true })
		// Inspect the rebuilt table.
		const data = JSON.parse(String(table.toJson())).pools[0].entries[0]
		console.info(
			'entry ' +
				[
					data.weight,
					data.quality,
					data.conditions.length,
					data.functions.length
				].join('/')
		)
	})
})
```

## What it does

Calling `table.clearPools()` removed the original potato pool. Separate calls to `clearFunctions()` and `clearConditions()` removed the corresponding sections from the serialized table. After removing the original conditions and pools and adding a single apple pool, a chest roll returned only one apple.
