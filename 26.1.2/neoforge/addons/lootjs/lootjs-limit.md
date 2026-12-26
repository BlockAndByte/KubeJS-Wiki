---
title: Limit a stack of sticks
topic_id: addon.lootjs.lootjs-limit
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-limit.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

This example replaces the contents of the vanilla bonus chest. Use it on its own.

This example replaces all original bonus chest loot. Run it separately from other examples that clear the same table.

## Syntax

`LootEntry.of(value).setCount(count).limitCount(min, max)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:stick'` | Item supplied by this loot entry. |
| `count` | `7` | Number of items in the resulting stack. |
| `min` | `2` | Lower bound of the range. |
| `max` | `4` | Upper bound of the range. |

`.limitCount(min, max)` clamps the count after `.setCount(7)` sets the initial stack size.

## Example

```javascript
// Edit the bonus chest with LootJS
LootJS.lootTables(event => {
	// Find the vanilla bonus chest
	const table = event.getLootTable('minecraft:chests/spawn_bonus_chest')
	table.clear()
	// Limit a stack of sticks
	table.createPool(pool => {
		pool.rolls(1)
		// Minimum, maximum.
		pool.addEntry(LootEntry.of('minecraft:stick').setCount(7).limitCount(2, 4))
	})
})
```

## What it does

The pool starts with seven sticks and limits the stack to between two and four. The chest receives four sticks.
