---
title: "Find a loot pool by name"
topic_id: addon.lootjs.find-a-loot-pool-by-name
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.find-a-loot-pool-by-name.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_find-a-loot-pool-by-name.js`. Restart Minecraft.

## Syntax

`table.createPool().name(label)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `label` | `'tools'` | Name assigned to the loot pool. |

`table.getPoolByName(label)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `label` | `'tools'` | Name of the pool to retrieve. |

`table.createPool().name(label)` adds a named pool. `table.getPoolByName(label)` retrieves it from the same table.

## Example

```javascript
// Look up a named pool in a dungeon chest table.
LootJS.lootTables(event => {
	// Choose the vanilla simple dungeon table.
	const table = event.getLootTable('minecraft:chests/simple_dungeon')
	table.createPool().name('tools')
	// Read the pool using the name assigned above.
	const pool = table.getPoolByName('tools')
	console.info('Loot pool: ' + pool.getName())
})
```

## What it does

The log showed `Loot pool: tools`. This example creates an empty pool and adds no drops.
