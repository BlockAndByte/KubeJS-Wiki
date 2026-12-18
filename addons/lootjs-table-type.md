---
layout: wiki
title: "Select chest loot tables by type"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Count registered chest loot tables without changing their contents.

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
