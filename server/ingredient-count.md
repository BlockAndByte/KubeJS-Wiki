---
layout: wiki
title: "Change an ingredient count"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const stick = Ingredient.of('minecraft:stick')
  const three = stick.withCount(3)
  console.info('ingredient-count ' + (stick.asStack().count() + ' ' + three.count() + ' ' + three.ingredient().test(Item.of('minecraft:stick'))))
})
```

## What it does

`asStack()` defaults to one stick. `withCount(3)` sets the required count to three. `ingredient()` reads the underlying item test separately.
