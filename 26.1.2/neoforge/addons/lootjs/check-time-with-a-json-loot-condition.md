---
title: Check time with a JSON loot condition
topic_id: addon.lootjs.check-time-with-a-json-loot-condition
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.check-time-with-a-json-loot-condition.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`event.addTableModifier(table).matchCustomCondition(value).addLoot(loot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/spawn_bonus_chest'` | Loot table that receives the modifier. |
| `value` | `{ condition: 'minecraft:time_check', clock: 'minecraft:overworld', period: 1, value: 0 }` | Value to check with `matchCustomCondition`. |
| `loot` | `'minecraft:gold_nugget'` | Loot entry to add. |

Pass a `minecraft:time_check` object to `.matchCustomCondition`. Set the clock, period and value to compare. With period 1 the remainder is always zero.

## Example

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/spawn_bonus_chest')
		.matchCustomCondition({
			condition: 'minecraft:time_check',
			clock: 'minecraft:overworld',
			period: 1,
			value: 0
		})
		.addLoot('minecraft:gold_nugget')
})
```

## What it does

The period-one clock check matches zero. Matching zero adds a gold nugget. Matching one adds nothing.

## Issues

> LootJS 26.1.2-4.0.0 reports `matchTime()` as unsupported. The JSON condition above works with the explicit world clock.
