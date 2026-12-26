---
title: Replace the bonus chest loot table
topic_id: addon.lootjs.replace-the-bonus-chest-loot-table
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.overview.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`table.clear()`

`table.createPool(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `pool => { … }` | Defines the entries and rules of the loot pool. |

Use `table.clear()` to remove the original pools. `table.createPool(callback)` builds one replacement pool that rolls once.

## Example

```javascript
LootJS.lootTables(event => {
	// Store the loot table result in table.
	const table = event.getLootTable('minecraft:chests/spawn_bonus_chest')
	table.clear()
	table.createPool(pool => {
		pool.rolls(1)
		pool.addEntry(LootEntry.of('minecraft:diamond_hoe'))
	})
})
```

## What it does

Replaces the bonus chest loot with one diamond hoe. Rolling the loaded table produced just that stack.
