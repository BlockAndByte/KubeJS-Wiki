---
title: Add loot when a roll contains a diamond hoe
topic_id: addon.lootjs.add-loot-when-a-roll-contains-a-diamond-hoe
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.add-loot-when-a-roll-contains-a-diamond-hoe.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`event.addTableModifier(table).containsLoot(itemId).addLoot(loot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/spawn_bonus_chest'` | Loot table that receives the modifier. |
| `itemId` | `'minecraft:diamond_hoe'` | Item to look for in the generated loot. |
| `loot` | `'minecraft:torch'` | Loot entry to add. |

Use `.containsLoot(itemId)` before `.addLoot`. Only rolls already containing the hoe receive the torch.

## Example

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/spawn_bonus_chest')
		.containsLoot('minecraft:diamond_hoe')
		.addLoot('minecraft:torch')
})
```

## What it does

This adds one torch when the bonus chest roll contains a diamond hoe. The [bonus chest table](replace-the-bonus-chest-loot-table.md) supplies the hoe for testing. The raw table roll still produces only the hoe.
