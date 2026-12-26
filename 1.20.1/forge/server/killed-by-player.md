---
title: "Require a player kill for a drop"
topic_id: core.server.killed-by-player
kind: guide
folders:
  - server_scripts
examples:
  - core.server.killed-by-player.example1
---

Save this in `kubejs/server_scripts/killed-by-player.js`. Start the server.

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
		table.addPool(pool=>pool.addItem('minecraft:apple').killedByPlayer())
	})
})
```

## What it does

The apple dropped for both player kills and stayed absent after generic damage. Calling the same condition on the table and pool builders wrote `minecraft:killed_by_player` in each condition list. This checks serialization only.
