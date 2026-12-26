---
title: Set a fluid ingredient amount
topic_id: core.server.fluid-sized
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-sized.example
section: Server scripts
related:
  - core.server.fluid-threshold
  - core.server.fluid-test
  - core.server.fluid-format-water-test
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`water.withAmount(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `500` | New quantity assigned to the fluid stack. |

`Fluid.sizedIngredientOf(water, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `water` | `water` | Fluid to match before applying the minimum quantity. |
| `amount` | `500` | Minimum amount required for the fluid to match. |

`Fluid.sizedIngredientOf(sizedIngredientOf)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `sizedIngredientOf` | `b` | Existing sized ingredient to copy. |

`water.withAmount(amount)` and `Fluid.sizedIngredientOf(water, amount)` set the same minimum. Pass a sized ingredient alone to the second helper to copy it.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of result in water.
	const water = Fluid.ingredientOf('minecraft:water')
	// Store the with amount result in a.
	const a = water.withAmount(500)
	// Store the sized ingredient of result in b.
	// Ingredient, amount.
	const b = Fluid.sizedIngredientOf(water, 500)
	// Store the sized ingredient of result in c.
	const c = Fluid.sizedIngredientOf(b)
	console.info(
		'fluid-sized ' +
			(a.amount() + ' ' + b.test(Fluid.water(499)) + ' ' + c.test(Fluid.water(500)))
	)
})
```

## What it does

Both constructors describe 500 mB of water. The filter rejected 499 mB and the copied filter accepted 500 mB.
