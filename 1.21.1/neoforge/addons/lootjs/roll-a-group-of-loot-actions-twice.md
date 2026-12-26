---
title: "Roll a group of loot actions twice"
topic_id: addon.lootjs.roll-a-group-of-loot-actions-twice
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.roll-a-group-of-loot-actions-twice.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_roll-a-group-of-loot-actions-twice.js`. Restart Minecraft.

## Syntax

`event.addTableModifier(table).group(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/simple_dungeon'` | Loot table that receives the modifier. |
| `callback` | `group => { … }` | Adds entries to this loot group. |

`group.rolls(count).addLoot(loot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `count` | `2` | Number of times to roll the pool. |
| `loot` | `'minecraft:diamond_hoe'` | Loot entry to add. |

`group(callback)` collects actions for the loot table. `rolls(count)` controls how many times that group runs.

## Example

```javascript
// Roll a group twice for each simple dungeon chest.
LootJS.modifiers(event => {
	// Select the vanilla dungeon chest table.
	event.addTableModifier('minecraft:chests/simple_dungeon').group(group => {
		group.rolls(2).addLoot('minecraft:diamond_hoe')
	})
})
```

## What it does

One chest roll produced two diamond hoes, one for each group roll.
