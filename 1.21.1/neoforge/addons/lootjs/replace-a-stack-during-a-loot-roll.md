---
title: "Replace a stack during a loot roll"
topic_id: addon.lootjs.replace-a-stack-during-a-loot-roll
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.replace-a-stack-during-a-loot-roll.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_replace-a-stack-during-a-loot-roll.js`. Restart Minecraft.

## Syntax

`event.addTableModifier(table).addLoot(loot).modifyLoot(filter, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/simple_dungeon'` | Loot table that receives the modifier. |
| `loot` | `'minecraft:diamond_hoe'` | Loot entry to add. |
| `filter` | `'minecraft:diamond_hoe'` | Limits which entries the call affects. |
| `callback` | `stack => { … }` | Changes the generated loot before it is returned. |

`modifyLoot(filter, callback)` passes each matching stack to the callback. Return the stack to put in its place.

## Example

```javascript
// Replace a bonus hoe with a pickaxe on a dungeon chest roll.
LootJS.modifiers(event => {
	// Select the vanilla dungeon chest table.
	event.addTableModifier('minecraft:chests/simple_dungeon')
		.addLoot('minecraft:diamond_hoe')
		// Match the hoe and return the replacement stack.
		.modifyLoot('minecraft:diamond_hoe', stack => Item.of('minecraft:diamond_pickaxe'))
})
```

## What it does

The dungeon chest roll gave one diamond pickaxe and no diamond hoe.
