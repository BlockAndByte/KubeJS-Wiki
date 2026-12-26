---
title: "Add a pool to a chest table"
topic_id: core.server.modify-chest-loot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.modify-chest-loot.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/modify-chest-loot.js`

## Syntax

`ServerEvents.chestLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.chestLootTables` fires. |

## Example

```javascript
// Add a pool to a chest table.
ServerEvents.chestLootTables(event => {
	// Add a pool to a chest table.
	event.addJson('kubejs:orchard', {
		type: 'minecraft:chest',
		pools: [{ rolls: 1, entries: [{ type: 'minecraft:item', name: 'minecraft:carrot' }] }]
	})
	// Add a pool to a chest table.
	event.modify('kubejs:orchard', loot =>
		loot.addPool(pool => pool.addItem('minecraft:potato'))
	)
})
```

## What it does

The test registered an orchard chest table from JSON and appended another pool with `event.modify`. Rolling the result returned both the original carrot and the new potato.
