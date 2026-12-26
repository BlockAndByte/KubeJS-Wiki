---
title: "Attach a condition to one loot entry"
topic_id: addon.lootjs.attach-a-condition-to-one-loot-entry
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.attach-a-condition-to-one-loot-entry.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_attach-a-condition-to-one-loot-entry.js`. Restart Minecraft.

## Syntax

`hoe.addCondition(condition)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `condition` | `LootCondition.killedByPlayer()` | Condition required for the action. |

`entry.addCondition(condition)` applies the check to that entry.

## Example

```javascript
// Add two entries to the dungeon chest table.
LootJS.modifiers(event => {
	// Require a player kill for the hoe.
	const hoe = LootEntry.of('minecraft:diamond_hoe')
	hoe.addCondition(LootCondition.killedByPlayer())
	// Leave the pickaxe unconditional.
	event.addTableModifier('minecraft:chests/simple_dungeon')
		.addLoot(hoe)
		.addLoot('minecraft:diamond_pickaxe')
})
```

## What it does

The chest roll gave a diamond pickaxe. It had no player kill, so the hoe was absent. Empty entries, items, table references and tags each accepted one condition.
