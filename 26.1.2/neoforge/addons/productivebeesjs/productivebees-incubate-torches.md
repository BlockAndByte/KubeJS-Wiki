---
title: Set incubator time and output count
topic_id: addon.productivebeesjs.productivebees-incubate-torches
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-incubate-torches.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Adapt the coal and stick torch recipe for the incubator. This adds a custom machine recipe.

## Syntax

`event.recipes.productivebees.incubation(result, input, catalyst, ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `result` | `'4x minecraft:torch'` | Item or stack produced by the recipe. |
| `input` | `'minecraft:coal'` | Ingredient to process. |
| `catalyst` | `'minecraft:stick'` | Item used as the incubation catalyst. |
| `ticks` | `40` | Length of time in ticks. |
| `id` | `'kubejs:incubate_torches'` | Sets the recipe identifier. |

`incubation(result, input, catalyst, ticks)` specifies four torches, coal, a stick and 40 ticks of processing.

## Example

```javascript
// Adapt the coal and stick torch recipe for the incubator.
ServerEvents.recipes(event => {
	// Add a separate machine recipe and keep the crafting recipe.
	// Result, input, catalyst, processing time.
	event.recipes.productivebees.incubation(
		'4x minecraft:torch',
		'minecraft:coal',
		'minecraft:stick',
		40
	).id('kubejs:incubate_torches')
})
```

## What it does

Place one coal in the input slot and one stick in the catalyst slot. The powered incubator waited until both were present, then consumed them and produced four torches. The recipe requests 40 ticks.
