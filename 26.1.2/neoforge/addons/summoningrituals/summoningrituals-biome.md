---
title: Restrict a ritual to a biome
check_scope: Registered recipe only
topic_id: addon.summoningrituals.summoningrituals-biome
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-biome.example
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
| `id` | `'kubejs:ritual_biome'` | Recipe ID used to look up or replace this recipe. |

`c.biomes(ids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ids` | `['minecraft:desert']` | Biome IDs affected by the change. |

`.conditions(callback)` passes a condition builder to the callback. Use `c.biomes(ids)` on that builder. Pass a list of biome IDs. The example selects just the desert. The check covers the registered condition.

## Example

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Restrict a ritual to a biome.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.conditions(c => c.biomes(['minecraft:desert']))
		.id('kubejs:ritual_biome')
})
```

## What it does

The location condition selects the desert biome.
