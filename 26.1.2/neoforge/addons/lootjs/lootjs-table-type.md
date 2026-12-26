---
title: Select chest loot tables by type
topic_id: addon.lootjs.lootjs-table-type
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-table-type.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Count registered chest loot tables without changing their contents.

## Syntax

`event.modifyLootTables(modifyLootTables)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `modifyLootTables` | `LootType.CHEST` | Loot tables whose contents should change. |

Read `event.modifyLootTables(LootType.CHEST).tables` to inspect the selected tables without modifying any entries.

## Example

```javascript
// Inspect the loot tables when the server loads them.
LootJS.lootTables(event => {
	// Select tables that use the chest loot context.
	const chests = event.modifyLootTables(LootType.CHEST).tables
	console.info('Chest tables found: ' + chests.size())
})
```

## What it does

The count appears in the server log. The selection included the vanilla bonus chest and excluded block tables. Installed mods and data packs can change the count.
