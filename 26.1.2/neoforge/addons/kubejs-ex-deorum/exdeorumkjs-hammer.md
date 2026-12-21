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

## Syntax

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

The hammer recipe accepts polished or smooth basalt and specifies one basalt as the result. The replacement registered under its new ID.

## Issues

> The two-argument hammer call omitted `result_amount`, so the recipe failed to load. Supply the amount as the third argument.
