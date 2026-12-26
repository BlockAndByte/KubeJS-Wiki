---
title: "Apply a loot function conditionally"
topic_id: core.server.conditional-loot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.conditional-loot.example1
---

Save this in `kubejs/server_scripts/conditional-loot.js`. Start the server.

## Syntax

`ServerEvents.chestLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.chestLootTables` fires. |

## Example

```javascript
// Handle chest loot tables.
ServerEvents.chestLootTables(event=>{
	// Name the pantry table and supply its builder.
	event.addChest('kubejs:pantry',table=>{
		table.addPool(pool=>{
			// Create the apple entry.
			const a=pool.addItem('minecraft:apple')
			a.addConditionalFunction(fn=>{
				fn.randomChance(1)
				fn.count(4)
			})
			a.addConditionalFunction(fn=>{
				fn.randomChance(0)
				fn.count(7)
			})
		})
	})
})
```

## What it does

The first condition always ran and set the count to four. The second never ran, leaving four apples in the stack. Use a separate `addConditionalFunction` callback for each change. Inside one callback, `count(5).nbt({rank: 3})` kept the tag on just one stick. Reversing the calls gave five sticks without the tag. Two callbacks produced five tagged sticks. Tables and pools applied both chained changes. The table and pool builders each stored `minecraft:random_chance` with a chance of `0.5` and serialized `minecraft:survives_explosion` as a separate condition. This checks the generated JSON only. A guaranteed count function on the apple pool yielded four apples and one stick. A table-wide function yielded three of each. A second function with zero chance left both results unchanged. Use `table.toJson()` to inspect the result. An entry and a conditional function each kept their own entity, score, player kill, looting chance and explosion conditions. Their `lootTable()` calls stored different seeds for the same dungeon table. This checks serialization only. In a nested conditional function, `count(4)` produced a uniform range with both limits set to four.
