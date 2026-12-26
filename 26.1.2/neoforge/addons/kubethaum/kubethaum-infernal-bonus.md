---
title: Add an Infernal Furnace bonus
topic_id: addon.kubethaum.kubethaum-infernal-bonus
kind: guide
addon_id: kubethaum
folders:
  - server_scripts
examples:
  - addon.kubethaum.kubethaum-infernal-bonus.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Add a bonus to clay ball smelting without changing the brick recipe.

## Syntax

`Thaumaturge.infernalBonus(event, input, output, count, chance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |
| `input` | `'minecraft:clay_ball'` | Ingredient to process. |
| `output` | `'minecraft:brick'` | Item or stack produced by the recipe. |
| `count` | `1` | Number of entries or units. |
| `chance` | `0.5` | Probability of the outcome. |

`Thaumaturge.infernalBonus(event, input, output, count, chance)` adds a possible brick result to clay ball processing during data generation.

## Example

```javascript
// Apply the bonus after the installed mods have supplied their data.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Add one extra brick with a 50 percent chance.
	// Data, input, output, count, chance.
	Thaumaturge.infernalBonus(event, 'minecraft:clay_ball', 'minecraft:brick', 1, 0.5)
})
```

## What it does

The Infernal Furnace bonus list for clay balls contains one entry for a single brick with a chance of 0.5. This checks the loaded bonus settings. Individual smelts can vary.
