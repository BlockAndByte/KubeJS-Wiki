---
title: "Specify a sized fluid ingredient"
topic_id: core.server.ingredient-format-water-flat
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-water-flat.example
section: Server scripts
---

Choose the form that fits your script. Run the examples separately.

## Write water as flat ingredient JSON

**Folder** [`kubejs/server_scripts/`](../../index.md)

### Syntax

`Fluid.sizedIngredientOf(ingredient, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `Fluid.ingredientOf('minecraft:water')` | Ingredient to match. |
| `amount` | `500` | Minimum amount required for the fluid to match. |

`sized.toFlatJson().toString()`

`Fluid.sizedIngredientOf(ingredient, amount)` pairs a fluid filter with a volume in millibuckets. Call `sized.toFlatJson()` to serialize it.

### Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of result in sized.
	// Ingredient, amount.
	const sized = Fluid.sizedIngredientOf(Fluid.ingredientOf('minecraft:water'), 500)
	console.info('ingredient-format-water-flat ' + sized.toFlatJson().toString())
})
```

### What it does

Serializes 500 mB of water as `{"ingredient":"minecraft:water","amount":500}`. The flat and nested forms produced the same JSON for this simple fluid ingredient.

## Write water as nested ingredient JSON

**Folder** [`kubejs/server_scripts/`](../../index.md)

### Syntax

`Fluid.sizedIngredientOf(ingredient, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `Fluid.ingredientOf('minecraft:water')` | Ingredient to match. |
| `amount` | `500` | Minimum amount required for the fluid to match. |

`sized.toNestedJson().toString()`

`Fluid.sizedIngredientOf(ingredient, amount)` pairs a fluid filter with a volume in millibuckets. Call `sized.toNestedJson()` to serialize it.

### Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of result in sized.
	// Ingredient, amount.
	const sized = Fluid.sizedIngredientOf(Fluid.ingredientOf('minecraft:water'), 500)
	console.info('ingredient-format-water-nested ' + sized.toNestedJson().toString())
})
```

### What it does

Serializes 500 mB of water as `{"ingredient":"minecraft:water","amount":500}`. The flat and nested forms produced the same JSON for this simple fluid ingredient.

## Write lava as flat ingredient JSON

**Folder** [`kubejs/server_scripts/`](../../index.md)

### Syntax

`Fluid.sizedIngredientOf(ingredient, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `Fluid.ingredientOf('minecraft:lava')` | Ingredient to match. |
| `amount` | `1000` | Minimum amount required for the fluid to match. |

`sized.toFlatJson().toString()`

`Fluid.sizedIngredientOf(ingredient, amount)` pairs a fluid filter with a volume in millibuckets. Call `sized.toFlatJson()` to serialize it.

### Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of result in sized.
	// Ingredient, amount.
	const sized = Fluid.sizedIngredientOf(Fluid.ingredientOf('minecraft:lava'), 1000)
	console.info('ingredient-format-lava-flat ' + sized.toFlatJson().toString())
})
```

### What it does

Serializes 1000 mB of lava as `{"ingredient":"minecraft:lava","amount":1000}`. The flat and nested forms produced the same JSON for this simple fluid ingredient.

## Write lava as nested ingredient JSON

**Folder** [`kubejs/server_scripts/`](../../index.md)

### Syntax

`Fluid.sizedIngredientOf(ingredient, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `Fluid.ingredientOf('minecraft:lava')` | Ingredient to match. |
| `amount` | `1000` | Minimum amount required for the fluid to match. |

`sized.toNestedJson().toString()`

`Fluid.sizedIngredientOf(ingredient, amount)` pairs a fluid filter with a volume in millibuckets. Call `sized.toNestedJson()` to serialize it.

### Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of result in sized.
	// Ingredient, amount.
	const sized = Fluid.sizedIngredientOf(Fluid.ingredientOf('minecraft:lava'), 1000)
	console.info('ingredient-format-lava-nested ' + sized.toNestedJson().toString())
})
```

### What it does

Serializes 1000 mB of lava as `{"ingredient":"minecraft:lava","amount":1000}`. The flat and nested forms produced the same JSON for this simple fluid ingredient.
