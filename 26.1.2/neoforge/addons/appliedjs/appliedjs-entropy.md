---
title: Cool water into ice
topic_id: addon.appliedjs.appliedjs-entropy
kind: guide
addon_id: appliedjs
folders:
  - server_scripts
examples:
  - addon.appliedjs.appliedjs-entropy.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Build an entropy cooling recipe from a fluid input and a block output.

## Syntax

`event.recipes.ae2.entropy(mode, output, input).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `mode` | `EntropyRecipe.COOL` | Selects the transformation used by the entropy manipulator. |
| `output` | `EntropyRecipe.createWithBlock('minecraft:ice').buildAsOutput()` | Item or stack produced by the recipe. |
| `input` | `EntropyRecipe.createWithFluid('minecraft:water').buildAsInput()` | Ingredient to process. |
| `id` | `'kubejs:example_entropy'` | Sets the recipe identifier. |

`event.recipes.ae2.entropy(mode, output, input)` takes the cooling mode, ice block output and water fluid input in that order.

## Example

```javascript
// Replace the existing AE2 recipe without duplicating it.
ServerEvents.recipes(event => {
	// Remove the original by its exact ID.
	event.remove({ id: 'ae2:entropy/cool/water_ice' })
	// Build an entropy cooling recipe from a fluid input and a block output.
	// Mode, output, input.
	event.recipes.ae2.entropy(
		EntropyRecipe.COOL,
		EntropyRecipe.createWithBlock('minecraft:ice').buildAsOutput(),
		EntropyRecipe.createWithFluid('minecraft:water').buildAsInput()
	).id('kubejs:example_entropy')
})
```

## What it does

The registered recipe uses cooling mode and outputs ice. The output comes before the input in the function call. This example replaces the existing recipe with the same ingredients under a new ID.
