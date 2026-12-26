---
title: "Smelt loot before it drops"
topic_id: core.server.smelt-loot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.smelt-loot.example1
---

Save this in `kubejs/server_scripts/smelt-loot.js`. Start the server.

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
		table.addPool(pool=>pool.addItem('minecraft:raw_iron').furnaceSmelt())
	})
})
```

## What it does

Calling `furnaceSmelt()` on a raw iron entry produced an iron ingot. The same smelting function turned raw iron into an iron ingot on a whole table, a pool and a conditional function.
