---
title: "Change block drops"
topic_id: addon.lootjs.block-drops
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.block-drops.example1
---

Requires [LootJS 2.13.1](https://modrinth.com/mod/lootjs/version/wltVDhRB).

`kubejs/server_scripts/lootjs_block-drops.js`

## Syntax

`event.addBlockLootModifier(blockId).addLoot(itemId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `blockId` | `'minecraft:dirt'` | Block whose loot table is modified. |
| `itemId` | `'minecraft:diamond'` | Item to include in the loot pool. |

`event.addBlockLootModifier(blockId).removeLoot(itemId).addLoot(itemId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `blockId` | `'minecraft:sand'` | Block whose loot table is modified. |
| `removeLoot.itemId` | `'minecraft:sand'` | Item to exclude from the generated loot. |
| `addLoot.itemId` | `'minecraft:emerald'` | Item to include in the loot pool. |

`event.addBlockLootModifier(blockId)` selects a block. Use `.addLoot(itemId)` for an extra drop or chain it after `.removeLoot(itemId)` to replace a drop.

## Example

```javascript
LootJS.modifiers(event => {
	// Add one diamond to dirt drops.
	event.addBlockLootModifier('minecraft:dirt').addLoot('minecraft:diamond')
	// Replace sand with an emerald.
	event.addBlockLootModifier('minecraft:sand').removeLoot('minecraft:sand').addLoot('minecraft:emerald')
})
```

## What it does

Dirt drops one extra diamond. Sand drops an emerald instead of sand. The modifiers select specific blocks. Mining gravel with the same shovel produced neither bonus.
