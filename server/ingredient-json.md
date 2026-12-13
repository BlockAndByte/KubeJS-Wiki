---
layout: wiki
title: "Read a single ingredient from JSON"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const match = Ingredient.parseJson('minecraft:stick').getOrThrow()
  console.info('ingredient-json ' + (match.test(Item.of('minecraft:stick')) + ' / ' + match.test(Item.of('minecraft:stone'))))
})
```

## What it does

The JSON string represents a stick. The resulting ingredient accepts a stick and rejects stone.
