---
title: "Add an item to dungeon chest loot"
topic_id: addon.lootjs.dungeon-loot
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.dungeon-loot.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_dungeon-loot.js`. Restart Minecraft.

## Syntax

`event.addTableModifier(id).addLoot(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:chests/simple_dungeon'` | Identifies the loot table. |
| `item` | `'minecraft:diamond_hoe'` | Item or stack to use. |

`event.addTableModifier(id)` selects a loot table. Chain `addLoot(item)` to add one stack to the generated loot.

## Example

```javascript
// Change loot after the table has rolled.
LootJS.modifiers(event => {
	// Add a diamond hoe to the simple dungeon chest table.
	event.addTableModifier('minecraft:chests/simple_dungeon').addLoot('minecraft:diamond_hoe')
})
```

## What it does

Rolling `minecraft:chests/simple_dungeon` produced one diamond hoe. A plains village house roll did not include the hoe.
