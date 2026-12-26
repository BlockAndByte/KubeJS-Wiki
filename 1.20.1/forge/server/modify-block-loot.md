---
title: "Replace a block's loot pools"
topic_id: core.server.modify-block-loot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.modify-block-loot.example1
---

Save this in `kubejs/server_scripts/modify-block-loot.js`. Start the server.

## Syntax

`ServerEvents.blockLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.blockLootTables` fires. |

## Example

```javascript
// Handle block loot tables.
ServerEvents.blockLootTables(event=>{
	// Select dirt and supply a callback to change the existing table.
	event.modifyBlock('minecraft:dirt',loot=>{
		loot.clearPools()
		loot.addPool(pool=>pool.addItem('minecraft:clay_ball'))
	})
})
```

## What it does

Rolling the dirt table returned a clay ball after the old pools were cleared.
