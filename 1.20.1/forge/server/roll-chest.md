---
title: "Roll a chest table from a script"
topic_id: core.server.roll-chest
kind: guide
folders:
  - server_scripts
examples:
  - core.server.roll-chest.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/roll-chest.js`

## Syntax

`Utils.rollChestLoot(rollChestLoot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `rollChestLoot` | `'kubejs:chests/produce'` | Chest loot table to roll. |

`Utils.rollChestLoot(id, entity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:chests/nested'` | Identifies the loot table. |
| `entity` | `pig` | Entity to use for this operation. |

`Utils.rollChestLoot(id, entity)` returns stacks for a chest table. Omit the entity to roll without one. Run this example alone so other scripts do not redefine `kubejs:produce` or `kubejs:nested`.

## Example

```javascript
// Roll a chest table from a script.
ServerEvents.loaded(event => {
	// Create an unspawned pig for the second roll.
	const pig = event.server.overworld().createEntity('minecraft:pig')
	function report(key, list) {
		var tally = {}
		list.forEach(stack => (tally[stack.id] = (tally[stack.id] || 0) + stack.count))
		console.info(
			'' +
				key +
				' ' +
				tally['minecraft:carrot'] +
				'/' +
				tally['minecraft:apple'] +
				'/' +
				(tally['minecraft:potato'] || 0)
		)
	}
	// Roll a chest table from a script.
	report('direct', Utils.rollChestLoot('kubejs:chests/produce'))
	// Roll the nested table with the pig as context.
	report('nested', Utils.rollChestLoot('kubejs:chests/nested', pig))
})

// Register the two tables before the server finishes loading.
ServerEvents.chestLootTables(event => {
	// Define the produce table and its two pools.
	event.addChest('kubejs:produce', table => {
		table.addPool(pool => {
			// Set both roll limits to two.
			pool.setUniformRolls(2,2)
			// Use carrots with weight one and three items per roll.
			pool.addItem('minecraft:carrot',1,3)
		})
		table.addPool(pool => {
			// Run three trials with guaranteed success.
			pool.setBinomialRolls(3,1)
			// Use apples with weight one.
			pool.addItem('minecraft:apple',1)
		})
	})
	// Reference the produce table in a second table.
	event.addChest('kubejs:nested', table => {
		table.addPool(pool => pool.addLootTable('kubejs:chests/produce'))
		table.addPool(pool => pool.addEmpty(1))
		table.addPool(pool => {
			pool.addCondition({condition:'minecraft:random_chance',chance:0})
			pool.addItem('minecraft:potato')
		})
	})
})
```

## What it does

Use `Utils.rollChestLoot('kubejs:chests/produce')` to get the resulting stacks. The overload that takes an entity as its second argument also returned six carrots and three apples when rolling a table that referenced the first one. An empty entry and a zero-chance pool contributed no items.
