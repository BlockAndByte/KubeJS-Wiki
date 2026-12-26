---
title: "Set the durability of loot"
topic_id: core.server.damage-loot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.damage-loot.example1
---

Save this in `kubejs/server_scripts/damage-loot.js`. Start the server.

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
		table.addPool(pool=>pool.addItem('minecraft:diamond_hoe').damage(0.5))
	})
})
```

## What it does

The diamond hoe rolled with 780 points of damage when the damage function received 0.5. Applying `damage(0.5)` at the table, pool or conditional level gave a diamond hoe with 780 damage.
