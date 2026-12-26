---
title: Require a north-facing altar
check_scope: Registered recipe only
topic_id: addon.summoningrituals.summoningrituals-facing
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-facing.example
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
| `id` | `'kubejs:ritual_facing'` | Recipe ID used to look up or replace this recipe. |

`c.facing(direction)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `direction` | `'north'` | Direction in which the altar must face. |

`.conditions(callback)` passes a condition builder to the callback. Use `c.facing(direction)` on that builder. Supply the direction the altar must face. The check covers the registered condition.

## Example

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Require a north-facing altar.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.conditions(c => c.facing('north'))
		.id('kubejs:ritual_facing')
})
```

## What it does

The block state condition requires north facing.
