---
title: "Restrict a dungeon reward by dimension"
topic_id: addon.lootjs.restrict-a-dungeon-reward-by-dimension
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.restrict-a-dungeon-reward-by-dimension.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_restrict-a-dungeon-reward-by-dimension.js`. Restart Minecraft.

## Syntax

`event.addTableModifier(table).matchDimension(id).addLoot(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/simple_dungeon'` | Loot table that receives the modifier. |
| `id` | `'minecraft:overworld'` | Dimension that must match. |
| `item` | `'minecraft:diamond_hoe'` | Item or stack to use. |

`matchDimension(id)` restricts the modifier to that dimension. `addLoot(item)` adds the reward.

## Example

```javascript
// Give one table a reward only in the Overworld.
LootJS.modifiers(event => {
	// Restrict the new reward by dimension.
	event.addTableModifier('minecraft:chests/simple_dungeon')
		.matchDimension('minecraft:overworld')
		.addLoot('minecraft:diamond_hoe')
	// Use the same table with a different dimension and item.
	event.addTableModifier('minecraft:chests/simple_dungeon')
		.matchDimension('minecraft:the_nether')
		.addLoot('minecraft:netherite_hoe')
})
```

## What it does

The Overworld roll contained one diamond hoe and no netherite hoe. Running the same dungeon table in the Nether gave one netherite hoe and no diamond hoe.
