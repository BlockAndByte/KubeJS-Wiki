---
title: "Set a chance for an extra chest reward"
topic_id: addon.lootjs.set-a-chance-for-an-extra-chest-reward
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.set-a-chance-for-an-extra-chest-reward.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_set-a-chance-for-an-extra-chest-reward.js`. Restart Minecraft.

## Syntax

`event.addTableModifier(table).randomChance(probability).addLoot(loot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/simple_dungeon'` | Loot table that receives the modifier. |
| `probability` | `1` | Chance that the loot condition passes. |
| `loot` | `'minecraft:diamond_hoe'` | Loot entry to add. |

`randomChance(probability)` adds a condition. A value of `1` makes the example deterministic.

## Example

```javascript
// Add one reward on every roll that passes the chance check.
LootJS.modifiers(event => {
	// Select the vanilla dungeon chest table.
	event.addTableModifier('minecraft:chests/simple_dungeon')
		.randomChance(1)
		.addLoot('minecraft:diamond_hoe')
})
```

## What it does

The chest roll included one diamond hoe. The full chance makes it possible to check the result on a single roll.
