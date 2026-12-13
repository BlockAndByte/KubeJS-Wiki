---
layout: wiki
title: "Test stack sizes"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const sized = Ingredient.of('minecraft:sugar', 3)
  console.info('ingredient-sugar ' + (sized.test(Item.of('minecraft:sugar', 2)) + ' ' + sized.test(Item.of('minecraft:sugar', 3))))
})
```

## What it does

The sized ingredient rejected two sugar and accepted three.
