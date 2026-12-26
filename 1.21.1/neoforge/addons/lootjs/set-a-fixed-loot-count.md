---
title: "Set a fixed loot count"
topic_id: addon.lootjs.set-a-fixed-loot-count
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.set-a-fixed-loot-count.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_set-a-fixed-loot-count.js`. Restart Minecraft.

## Syntax

`LootEntry.of(value).setCount(number)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:amethyst_shard'` | Item supplied by this loot entry. |
| `number` | `count` | Number of items in the resulting stack. |

`setCount(number)` supplies a fixed count. Pass the number directly.

## Example

```javascript
// Add three amethyst shards to each simple dungeon chest roll.
LootJS.modifiers(event => {
	// Set a fixed reward count.
	const count = 3
	// Add the reward only to the simple dungeon loot table.
	event.addTableModifier('minecraft:chests/simple_dungeon')
		.addLoot(LootEntry.of('minecraft:amethyst_shard').setCount(count))
})
```

## What it does

The dungeon roll gave three amethyst shards. The comparison roll from a plains village house gave none. In this version, passing the objects from `NumberProvider.constant` or `NumberProvider.uniform` into `setCount` raised a conversion error.
