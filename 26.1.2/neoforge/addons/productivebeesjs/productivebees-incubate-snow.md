---
title: Set the incubator input count
topic_id: addon.productivebeesjs.productivebees-incubate-snow
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-incubate-snow.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Adapt the four-snowball crafting recipe for the incubator. This adds a custom machine recipe.

## Syntax

`event.recipes.productivebees.incubation(result, input).inputCount(inputCount).energy(cost).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `result` | `'minecraft:snow_block'` | Item or stack produced by the recipe. |
| `input` | `'minecraft:snowball'` | Ingredient to process. |
| `inputCount` | `4` | Number of input items required per operation. |
| `cost` | `0` | Energy cost of the operation. |
| `id` | `'kubejs:incubate_snow'` | Sets the recipe identifier. |

`incubation(result, input)` sets the output and required item. `.inputCount(4)` requires four snowballs and `.energy(0)` removes the power cost.

## Example

```javascript
// Adapt the four-snowball crafting recipe for the incubator.
ServerEvents.recipes(event => {
	// Add a separate machine recipe and keep the crafting recipe.
	// Result, input.
	event.recipes.productivebees.incubation(
		'minecraft:snow_block',
		'minecraft:snowball'
	).inputCount(4).energy(0).id('kubejs:incubate_snow')
})
```

## What it does

Three snowballs stayed in the input slot. With four snowballs, the incubator produced one snow block without power. This example uses the machine’s default processing time. Allow about three minutes at 20 ticks per second with the tested 3,600-tick setting.

## Issues

> This recipe works in the incubator, but it can hide other custom incubation recipes in JEI. With Productive Bees JS 1.0.0 and JEI 29.54.0.123, adding this recipe without a catalyst caused an empty ingredient error. JEI then returned none of the five honeycomb recipes it had found before. If your custom recipes disappear, check the client log for “Ingredients can't be empty” and try disabling this example.
