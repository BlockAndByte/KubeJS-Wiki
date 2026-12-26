---
title: Limit altar light
check_scope: Registered recipe only
topic_id: addon.summoningrituals.summoningrituals-light
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-light.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use only one flint and steel example at a time. Start the ritual with flint and use an iron ingot as the input.

## Syntax

`event.recipes.summoningrituals.altar(activator).input(input).output(output).conditions(callback).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `activator` | `'minecraft:flint'` | Item used to activate the altar. |
| `input` | `'minecraft:iron_ingot'` | Ingredient to process. |
| `output` | `SummoningItem.of('minecraft:flint_and_steel')` | Item or stack produced by the recipe. |
| `callback` | `c => { … }` | Configures the conditions the ritual must satisfy. |
| `id` | `'kubejs:ritual_light'` | Recipe ID used to look up or replace this recipe. |

`c.lightLevel(min, max)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `min` | `2` | Lower bound of the range. |
| `max` | `6` | Upper bound of the range. |

`.conditions(callback)` passes a condition builder to the callback. Use `c.lightLevel(min, max)` on that builder. Supply the lower and upper light levels. The check covers the registered condition.

## Example

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Limit altar light.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		// Minimum, maximum.
		.conditions(c => c.lightLevel(2, 6))
		.id('kubejs:ritual_light')
})
```

## What it does

The location condition stores a light range from 2 through 6.
