---
title: Add bonus chest loot for a hotbar item
topic_id: addon.lootjs.lootjs-hotbar
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-hotbar.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Add one diamond hoe to the bonus chest when loot is generated for a player with a diamond in their hotbar.

## Syntax

`event.addTableModifier(table).matchAnyHotbarSlot(itemId).addLoot(loot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/spawn_bonus_chest'` | Loot table that receives the modifier. |
| `itemId` | `'minecraft:diamond'` | Item to look for in the hotbar. |
| `loot` | `'minecraft:diamond_hoe'` | Loot entry to add. |

`.matchAnyHotbarSlot(itemId)` checks all hotbar slots. The diamond is a condition and stays in the inventory.

## Example

```javascript
// Change only the vanilla bonus chest.
LootJS.modifiers(event => {
	// Look for a diamond in any of the nine hotbar slots.
	event.addTableModifier('minecraft:chests/spawn_bonus_chest')
		.matchAnyHotbarSlot('minecraft:diamond')
		.addLoot('minecraft:diamond_hoe')
})
```

## What it does

A diamond in the last hotbar slot added one diamond hoe to the chest loot. A diamond in the first main inventory slot or an empty inventory added none. The diamond stays in the inventory.
