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

The first condition always ran and set the count to four. The second never ran, leaving four apples in the stack.
