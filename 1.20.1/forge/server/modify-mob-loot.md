---
title: "Replace an entity's loot pools"
topic_id: core.server.modify-mob-loot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.modify-mob-loot.example1
---

Save this in `kubejs/server_scripts/modify-mob-loot.js`. Start the server.

## Syntax

`ServerEvents.entityLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.entityLootTables` fires. |

## Example

```javascript
// Handle entity loot tables.
ServerEvents.entityLootTables(event=>{
	// Select pigs and supply the table editing callback.
	event.modifyEntity('minecraft:pig',loot=>{
		loot.clearPools()
		loot.addPool(pool=>pool.addItem('minecraft:apple'))
	})
})
```

## What it does

Rolling the pig table returned an apple after its old pools were cleared.
