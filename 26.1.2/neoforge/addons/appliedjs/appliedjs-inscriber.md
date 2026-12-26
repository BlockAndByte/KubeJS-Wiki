---
title: Press fluix dust in an inscriber
topic_id: addon.appliedjs.appliedjs-inscriber
kind: guide
addon_id: appliedjs
folders:
  - server_scripts
examples:
  - addon.appliedjs.appliedjs-inscriber.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

AppliedJS can add an AE2 inscriber recipe. This example uses the ingredients and output of the built-in fluix dust recipe. Use it in a test pack to avoid a duplicate.

## Syntax

`event.recipes.ae2.inscriber(mode, result, inputs).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `mode` | `InscriberRecipe.INSCRIBE` | Selects the inscriber processing mode. |
| `result` | `'ae2:fluix_dust'` | Item or stack produced by the recipe. |
| `inputs` | `InscriberRecipe.inputs('#c:gems/fluix')` | Ingredients consumed by the recipe. |
| `id` | `'kubejs:pa_ae_inscriber'` | Recipe ID used to look up or replace this recipe. |

`event.recipes.ae2.inscriber(mode, result, inputs)` takes the inscribe mode, fluix dust output and the slot description returned by `InscriberRecipe.inputs`.

## Example

```javascript
// Add the existing fluix dust pattern under a separate recipe ID.
ServerEvents.recipes(event => {
	// Put the fluix gem in the middle slot and leave both presses empty.
	// Mode, output, inputs.
	event.recipes.ae2.inscriber(
		InscriberRecipe.INSCRIBE,
		'ae2:fluix_dust',
		InscriberRecipe.inputs('#c:gems/fluix')
	).id('kubejs:pa_ae_inscriber')
})
```

## What it does

The registered recipe has inscribe mode and fluix dust as its result. With two inputs, the first goes in the middle and the second goes on the bottom. Three inputs run from top to bottom. The checks covered registration and slot assignment.

See [Choose inscriber input positions](appliedjs-slots.md) for the single-input form and empty outer slots.
