---
title: Combine a weather check and a loot condition
topic_id: addon.lootjs.combine-a-weather-check-and-a-loot-condition
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.combine-a-weather-check-and-a-loot-condition.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`event.addTableModifier(table).matchWeather(raining, thundering).matchCustomCondition(value).pool(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/spawn_bonus_chest'` | Loot table that receives the modifier. |
| `raining` | `false` | Required rain state. |
| `thundering` | `false` | Required thunder state. |
| `value` | `{ condition: 'minecraft:random_chance', chance: 1 }` | Value to check with `matchCustomCondition`. |
| `callback` | `pool => { … }` | Defines the entries and rules of the loot pool. |

`.matchWeather(raining, thundering)` requires both flags to be false here. The JSON condition uses chance 1 and the pool rolls once.

## Example

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/spawn_bonus_chest')
		// Raining, thundering.
		.matchWeather(false, false)
		.matchCustomCondition({ condition: 'minecraft:random_chance', chance: 1 })
		.pool(pool => {
			pool.rolls(1)
			pool.addEntry(LootEntry.of('minecraft:bone').setCount(4))
		})
})
```

## What it does

The clear-weather bonus chest roll gains four bones. A separate rain-only modifier contributes nothing to that roll. The base loot table remains unchanged.
