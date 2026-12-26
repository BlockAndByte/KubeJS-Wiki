---
title: "Add bonus rolls for luck"
topic_id: core.server.loot-bonus-rolls
kind: guide
folders:
  - server_scripts
examples:
  - core.server.loot-bonus-rolls.example1
---

Save this in `kubejs/server_scripts/loot-bonus-rolls.js`. Start the server.

## Syntax

`ServerEvents.genericLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.genericLootTables` fires. |

## Example

```javascript
// Register a generic loot table during data loading.
ServerEvents.genericLootTables(event=>{
	// Name the table and provide its builder callback.
	event.addGeneric('kubejs:luck',table=>{
		// Add a pool with a single item.
		table.addPool(pool=>{
			// Start with one roll.
			pool.rolls=1
			// Add two rolls per point of luck.
			pool.bonusRolls=2
			// Give one diamond hoe on each roll.
			pool.addItem('minecraft:diamond_hoe')
		})
	})
})
```

## What it does

With one base roll and two bonus rolls, luck values of 0, 0.25, 0.5 and 1 yielded one, one, two and three diamond hoes. A fractional bonus below one produced no extra item in this test. The example defines a generic loot table. It does not attach the table to a chest or mob.
