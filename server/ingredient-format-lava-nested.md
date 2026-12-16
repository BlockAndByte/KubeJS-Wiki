---
layout: wiki
title: "Write lava as nested ingredient JSON"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the ingredient of result in sized.
	const sized = Fluid.sizedIngredientOf(Fluid.ingredientOf('minecraft:lava'), 1000)
	console.info('ingredient-format-lava-nested ' + sized.toNestedJson().toString())
})
```

## What it does

Serializes 1000 mB of lava as `{"ingredient":"minecraft:lava","amount":1000}`. The flat and nested forms produced the same JSON for this simple fluid ingredient.
