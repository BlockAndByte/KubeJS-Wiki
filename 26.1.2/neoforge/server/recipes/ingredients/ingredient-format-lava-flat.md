---
title: Write lava as flat ingredient JSON
topic_id: core.server.ingredient-format-lava-flat
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-lava-flat.example
section: Server scripts
related:
  - core.server.ingredient-json-string
  - core.server.ingredient-sugar
  - core.server.ingredient-format-lava-nested
  - core.server.ingredient-format-water-flat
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
	const sized = Fluid.sizedIngredientOf(Fluid.ingredientOf('minecraft:lava'), 1000)
	console.info('ingredient-format-lava-flat ' + sized.toFlatJson().toString())
})
```

## What it does

Serializes 1000 mB of lava as `{"ingredient":"minecraft:lava","amount":1000}`. The flat and nested forms produced the same JSON for this simple fluid ingredient.
