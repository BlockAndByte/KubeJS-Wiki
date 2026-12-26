---
title: "Limit the size of a dungeon reward"
topic_id: addon.lootjs.limit-the-size-of-a-dungeon-reward
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.limit-the-size-of-a-dungeon-reward.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_limit-the-size-of-a-dungeon-reward.js`. Restart Minecraft.

## Syntax

`LootEntry.of(value).setCount(count).limitCount(min, max)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:amethyst_shard'` | Item supplied by this loot entry. |
| `count` | `5` | Number of items in the resulting stack. |
| `min` | `2` | Lower bound of the range. |
| `max` | `3` | Upper bound of the range. |

`setCount(count)` sets the requested count. `limitCount(min, max)` then clamps the result.

## Example

```javascript
// Apply count functions to one new dungeon chest entry.
LootJS.modifiers(event => {
	// Set a count of five and cap the stack between two and three.
	const stack = LootEntry.of('minecraft:amethyst_shard').setCount(5).limitCount(2, 3)
	// Add the stack to simple dungeon chests.
	event.addTableModifier('minecraft:chests/simple_dungeon').addLoot(stack)
})
```

## What it does

The dungeon roll yielded three amethyst shards. A plains village house chest had none.
