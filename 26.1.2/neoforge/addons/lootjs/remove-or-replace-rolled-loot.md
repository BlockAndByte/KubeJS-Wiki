---
title: Remove or replace rolled loot
topic_id: addon.lootjs.remove-or-replace-rolled-loot
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.remove-or-replace-rolled-loot.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`event.addTableModifier(table).removeLoot(filter).replaceLoot(filter, replacement)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/simple_dungeon'` | Loot table that receives the modifier. |
| `removeLoot.filter` | `'minecraft:stick'` | Limits which entries the call affects. |
| `replaceLoot.filter` | `'minecraft:coal'` | Limits which entries the call affects. |
| `replacement` | `'minecraft:charcoal'` | Stack that replaces matching loot. |

`.removeLoot(filter)` removes matching stacks. `.replaceLoot(filter, replacement)` changes coal to charcoal in the dungeon chest roll.

## Example

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/simple_dungeon')
		.removeLoot('minecraft:stick')
		// Filter, loot entry.
		.replaceLoot('minecraft:coal', 'minecraft:charcoal')
})
```

## What it does

Targets the dungeon chest table. If a roll contains sticks, the modifier removes them. If it contains coal, the modifier replaces it with charcoal. A roll that started with both items ended with only charcoal.
