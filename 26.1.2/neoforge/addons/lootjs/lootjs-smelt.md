---
title: Smelt iron ore in a loot pool
topic_id: addon.lootjs.lootjs-smelt
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-smelt.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

This example replaces the contents of the vanilla bonus chest. Use it on its own.

This example replaces all original bonus chest loot. Run it separately from other examples that clear the same table.

## Syntax

`LootEntry.of(value).smelt()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:iron_ore'` | Item supplied by this loot entry. |

Use `.smelt()` on the iron ore entry to return the smelting result.

## Example

```javascript
// Edit the bonus chest with LootJS
LootJS.lootTables(event => {
	// Find the vanilla bonus chest
	const table = event.getLootTable('minecraft:chests/spawn_bonus_chest')
	table.clear()
	// Smelt iron ore in a loot pool
	table.createPool(pool => {
		pool.rolls(1)
		pool.addEntry(LootEntry.of('minecraft:iron_ore').smelt())
	})
})
```

## What it does

The pool returns an iron ingot from the iron ore entry.
