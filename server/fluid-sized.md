---
layout: wiki
title: "Set a fluid ingredient amount"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const water = Fluid.ingredientOf('minecraft:water')
  const a = water.withAmount(500)
  const b = Fluid.sizedIngredientOf(water, 500)
  const c = Fluid.sizedIngredientOf(b)
  console.info('fluid-sized ' + (a.amount() + ' ' + b.test(Fluid.water(499)) + ' ' + c.test(Fluid.water(500))))
})
```

## What it does

Both constructors describe 500 mB of water. The filter rejected 499 mB and the copied filter accepted 500 mB.
