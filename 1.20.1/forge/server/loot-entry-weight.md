---
title: "Set loot entry weight and quality"
topic_id: core.server.loot-entry-weight
kind: guide
folders:
  - server_scripts
examples:
  - core.server.loot-entry-weight.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/loot-entry-weight.js`

## Syntax

`ServerEvents.chestLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.chestLootTables` fires. |

`pool.addEntry(entry).weight(weight).quality(quality).addCondition(condition).addFunction(addFunction)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `{ type: 'minecraft:item', name: 'minecraft:apple' }` | Entry to include in the pool. |
| `weight` | `4` | Relative weight when choosing among entries. |
| `quality` | `2` | Quality used in the loot weight calculation. |
| `condition` | `{ condition: 'minecraft:random_chance', chance: 1 }` | Condition required for the action. |
| `addFunction` | `{ function: 'minecraft:set_count', count: 2 }` | Function that changes the generated loot. |

## Example

```javascript
// Set loot entry weight and quality.
ServerEvents.chestLootTables(event => {
	// Set loot entry weight and quality.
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

The chain `entry.weight(4).quality(2)` wrote four and two to the entry's weight and quality fields. This checked the saved values without measuring drop frequencies. A pool containing only `addEmpty(5)` stored a weight of five and returned no stacks.
