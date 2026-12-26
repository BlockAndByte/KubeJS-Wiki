---
title: "Limit the extra items from Looting"
topic_id: core.server.looting-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.looting-count.example1
---

Save this in `kubejs/server_scripts/looting-count.js`. Start the server.

## Syntax

`ServerEvents.entityLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.entityLootTables` fires. |

## Example

```javascript
// Handle entity loot tables.
ServerEvents.entityLootTables(event=>{
	// Replace the pig table with the supplied builder.
	event.addEntity('minecraft:pig',table=>{
		// Add two per Looting level and cap the total at four.
		table.addPool(pool=>pool.addItem('minecraft:stick').lootingEnchant(2,4))
	})
})
```

## What it does

The pig dropped one stick without Looting. With Looting III the stack reached the cap of four. A whole table, a pool and a conditional function each produced one sheet of paper without Looting and four with Looting III when the bonus was 2 and the limit was 4.
