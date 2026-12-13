---
layout: wiki
title: "Accept either ingredient"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const stick = Ingredient.of('minecraft:stick')
  const either = stick.or('minecraft:diamond')
  console.info('ingredient-or ' + (['stick', 'diamond', 'coal'].map(id => either.test(Item.of('minecraft:' + id))).join(', ')))
})
```

## What it does

Accepts a stick or a diamond and rejects coal.
