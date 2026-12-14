---
layout: wiki
title: "Write water as flat ingredient JSON"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const sized = Fluid.sizedIngredientOf(Fluid.ingredientOf('minecraft:water'), 500)
  console.info('ingredient-format-water-flat ' + (sized.toFlatJson().toString()))
})
```

## What it does

Serializes 500 mB of water as `{"ingredient":"minecraft:water","amount":500}`. The flat and nested forms produced the same JSON for this simple fluid ingredient.
