---
title: "Enchant a loot entry"
topic_id: core.server.enchant-loot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.enchant-loot.example1
---

Save this in `kubejs/server_scripts/enchant-loot.js`. Start the server.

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
		table.addPool(pool=>pool.addItem('minecraft:book').enchantRandomly(['minecraft:mending']))
		// Use 30 levels and disallow treasure enchantments.
		table.addPool(pool=>pool.addItem('minecraft:diamond_pickaxe').enchantWithLevels(30,false))
	})
})
```

## What it does

The book received Mending from a one-entry list. The pickaxe rolled with enchantments from the level-based function. Table, pool and conditional functions all produced a Mending book with the restricted list and an enchanted diamond pickaxe with the level-based helper.
