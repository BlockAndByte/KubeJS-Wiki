---
title: "Add a pool to a block loot table"
topic_id: core.server.block-loot-pool
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-loot-pool.example1
---

Save this in `kubejs/server_scripts/block-loot-pool.js`. Start the server.

## Syntax

`ServerEvents.blockLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.blockLootTables` fires. |

## Example

```javascript
// Edit block loot tables during the server reload.
ServerEvents.blockLootTables(event=>{
	// Select dirt and supply a callback that adds a pool containing a stick.
	event.addBlock('minecraft:dirt',loot=>loot.addPool(pool=>pool.addItem('minecraft:stick')))
})
```

## What it does

The dirt loot table returned a stick. The older `event.build()` call still generated an item for stone but logged a warning recommending `addBlock()`.
