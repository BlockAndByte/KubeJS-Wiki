---
layout: wiki
title: "Write lava as flat ingredient JSON"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const sized = Fluid.sizedIngredientOf(Fluid.ingredientOf('minecraft:lava'), 1000)
  console.info('ingredient-format-lava-flat ' + (sized.toFlatJson().toString()))
})
```

## What it does

Serializes 1000 mB of lava as `{"ingredient":"minecraft:lava","amount":1000}`. The flat and nested forms produced the same JSON for this simple fluid ingredient.
