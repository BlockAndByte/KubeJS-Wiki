---
title: Write water as flat ingredient JSON
topic_id: core.server.ingredient-format-water-flat
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-water-flat.example
section: Server scripts
related:
  - core.server.ingredient-format-lava-flat
  - core.server.ingredient-format-lava-nested
  - core.server.ingredient-format-water-nested
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Fluid.sizedIngredientOf(ingredient, amount)` pairs a fluid filter with a volume in millibuckets. Call `sized.toFlatJson()` to serialize it.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of result in sized.
	// Ingredient, amount.
	const sized = Fluid.sizedIngredientOf(Fluid.ingredientOf('minecraft:water'), 500)
	console.info('ingredient-format-water-flat ' + sized.toFlatJson().toString())
})
```

## What it does

Serializes 500 mB of water as `{"ingredient":"minecraft:water","amount":500}`. The flat and nested forms produced the same JSON for this simple fluid ingredient.
