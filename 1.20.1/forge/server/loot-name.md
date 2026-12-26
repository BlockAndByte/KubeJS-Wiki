---
title: "Name a loot stack"
topic_id: core.server.loot-name
kind: guide
folders:
  - server_scripts
examples:
  - core.server.loot-name.example1
---

Save this in `kubejs/server_scripts/loot-name.js`. Start the server.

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
		table.addPool(pool=>{
			pool.addItem('minecraft:stick').count(5).nbt({rank:3}).name('Oak')
		})
	})
})
```

## What it does

The rolled stack had five sticks, the name Oak and the NBT field rank set to three. The same name setter worked on a whole loot table, on one pool and inside a conditional function. Each test returned a stick with the name from the selected location.
