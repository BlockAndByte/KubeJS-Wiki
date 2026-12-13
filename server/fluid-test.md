---
layout: wiki
title: "Test a fluid ingredient"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const water = Fluid.ingredientOf('minecraft:water')
  console.info('fluid-test ' + (water.test(Fluid.water()) + ' ' + water.test(Fluid.lava())))
})
```

## What it does

The ingredient accepts water and rejects lava.
