---
title: Require open sky
check_scope: Registered recipe only
topic_id: addon.summoningrituals.summoningrituals-sky
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-sky.example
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
| `id` | `'kubejs:ritual_sky'` | Recipe ID used to look up or replace this recipe. |

`c.setOpenSky(required)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `required` | `true` | Controls whether the altar needs a clear view of the sky. |

`.conditions(callback)` passes a condition builder to the callback. Use `c.setOpenSky(required)` on that builder. Pass true to require open sky. The check covers the registered condition.

## Example

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Require open sky.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.conditions(c => c.setOpenSky(true))
		.id('kubejs:ritual_sky')
})
```

## What it does

The stored location condition requires a view of the sky.
