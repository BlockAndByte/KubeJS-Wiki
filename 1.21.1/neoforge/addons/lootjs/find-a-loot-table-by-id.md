---
title: "Find a loot table by ID"
topic_id: addon.lootjs.find-a-loot-table-by-id
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.find-a-loot-table-by-id.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_find-a-loot-table-by-id.js`. Restart Minecraft.

## Syntax

`event.hasLootTable(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `id` | Identifies the loot table. |

`event.getLootTable(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `id` | Identifies the loot table. |

`hasLootTable(id)` checks existence. `getLootTable(id)` returns the table for that ID.

## Example

```javascript
// Check for a loot table before changing it.
LootJS.lootTables(event => {
	// Select the vanilla dungeon chest table.
	const id = 'minecraft:chests/simple_dungeon'
	if (event.hasLootTable(id)) {
		console.info('Found table: ' + event.getLootTable(id).location)
	}
})
```

## What it does

The lookup found the vanilla simple dungeon chest table. The example leaves its contents unchanged.

## Issues

> This build reports `modifyLootTypeTables` and `addTypeModifier` as deprecated. Use `modifyLootTables(LootType.CHEST)` during table editing or `addTableModifier(LootType.CHEST)` during loot modification.
