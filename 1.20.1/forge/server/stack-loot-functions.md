---
title: "Apply loot functions at different levels"
topic_id: core.server.stack-loot-functions
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-loot-functions.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/stack-loot-functions.js`

## Syntax

`ServerEvents.chestLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.chestLootTables` fires. |

`table.clearFunctions()`

## Example

```javascript
// Apply loot functions at different levels.
ServerEvents.chestLootTables(event => {
	// Apply loot functions at different levels.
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

An entry function set the apple count to two. The pool added three and the table added four. The resulting stack held nine apples. A separate carrot entry with zero chance returned nothing.
