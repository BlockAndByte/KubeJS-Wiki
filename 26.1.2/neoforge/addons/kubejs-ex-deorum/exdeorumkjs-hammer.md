---
title: Hammer basalt variants
topic_id: addon.kubejs-ex-deorum.exdeorumkjs-hammer
kind: guide
addon_id: kubejs-ex-deorum
folders:
  - server_scripts
examples:
  - addon.kubejs-ex-deorum.exdeorumkjs-hammer.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Replace the original recipe using the values from Ex Deorum.

> Ex Deorum 4.0 reports a missing `ExDeorumKubeJsPlugin` at startup. The separate ExDeorumKJS 2601.2.0 plugin loaded and the world opened with this example. Check both plugin entries in the log when diagnosing registration problems.

## Syntax

`event.recipes.exdeorum.hammer(result, inputs, amount).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `result` | `'minecraft:basalt'` | Item or stack produced by the recipe. |
| `inputs` | `['minecraft:polished_basalt', 'minecraft:smooth_basalt']` | Ingredients consumed by the recipe. |
| `amount` | `ExDeorumKJS.constant(1)` | Number provider that determines how many items drop. |
| `id` | `'kubejs:example_hammer'` | Recipe ID used to look up or replace this recipe. |

`hammer(result, inputs, amount)` Supply the two accepted basalt variants as alternatives and a constant result count of one.

## Example

```javascript
// Recreate the existing recipe under a new ID.
ServerEvents.recipes(event => {
	// Remove the matching original recipe.
	event.remove({ id: 'exdeorum:hammer/basalt' })
	// Hammer basalt variants.
	// Output, input, quantity provider.
	event.recipes.exdeorum.hammer(
		'minecraft:basalt',
		['minecraft:polished_basalt', 'minecraft:smooth_basalt'],
		ExDeorumKJS.constant(1)
	).id('kubejs:example_hammer')
})
```

## What it does

The hammer recipe accepts polished or smooth basalt and specifies one basalt as the result. A diamond hammer broke each input block in survival. Each dropped one `minecraft:basalt`.

## Issues

> The two-argument hammer call omitted `result_amount`, so the recipe failed to load. Supply the amount as the third argument.
