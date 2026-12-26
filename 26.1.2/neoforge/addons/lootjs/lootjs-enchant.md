---
title: Restrict a random enchantment
topic_id: addon.lootjs.lootjs-enchant
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-enchant.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

This example replaces the contents of the vanilla bonus chest. Use it on its own.

This example replaces all original bonus chest loot. Run it separately from other examples that clear the same table.

## Syntax

`LootEntry.of(value).enchantRandomly(ids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item supplied by this loot entry. |
| `ids` | `['minecraft:unbreaking']` | Enchantments eligible for random selection. |

`.enchantRandomly(ids)` restricts the available enchantments to the supplied list. Here only Unbreaking is eligible.

## Example

```javascript
// Edit the bonus chest with LootJS
LootJS.lootTables(event => {
	// Find the vanilla bonus chest
	const table = event.getLootTable('minecraft:chests/spawn_bonus_chest')
	table.clear()
	// Restrict a random enchantment
	table.createPool(pool => {
		pool.rolls(1)
		pool.addEntry(
			LootEntry.of('minecraft:diamond_hoe')
				.enchantRandomly(['minecraft:unbreaking'])
		)
	})
})
```

## What it does

The diamond hoe receives Unbreaking. The list restricts which enchantment is chosen.
