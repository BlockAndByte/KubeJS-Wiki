---
title: Register an energizing recipe
topic_id: addon.powahjs.powah-niotic
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-niotic.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

This script replaces the standard niotic crystal recipe with the same materials, output and energy cost under a new ID.

Use this example separately from changes that target the original niotic crystal ID. It replaces that ID with `kubejs:niotic_crystal`.

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`event.recipes.powah.energizing(inputs, output, energy).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `inputs` | `['#c:gems/diamond']` | Ingredients consumed by the recipe. |
| `output` | `'powah:crystal_niotic'` | Item or stack produced by the recipe. |
| `energy` | `300000` | Energy required for the operation. |
| `id` | `'kubejs:niotic_crystal'` | Recipe ID used to look up or replace this recipe. |

Runs while recipes are being built.

`event.recipes.powah.energizing(['#c:gems/diamond'], 'powah:crystal_niotic', 300000)` Ingredients, output, energy in FE.

## Example

```javascript
// Rebuild Powah's niotic crystal recipe with its original ingredient and output.
ServerEvents.recipes(event => {
	// Remove the existing recipe before registering the replacement.
	event.remove({ id: 'powah:energizing/niotic_crystal' })

	// Supply the ingredients, output and energy cost in that order.
	// Ingredients, output, energy in FE.
	event.recipes.powah.energizing(['#c:gems/diamond'], 'powah:crystal_niotic', 300000)
		.id('kubejs:niotic_crystal')
})
```

## What it does

The original ID disappeared. The replacement used one ingredient slot and produced one niotic crystal from a diamond after the orb received 300,000 FE.
