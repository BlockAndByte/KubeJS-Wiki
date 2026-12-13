---
layout: wiki
title: "Read a fluid holder"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const water = Fluid.water(250)
  console.info('fluid-holder ' + (water.getRegistry().getKey(water.getFluid()) + ' ' + water.asHolder().value() + ' ' + Fluid.getEmpty().isEmpty()))
})
```

## What it does

Both lookups identify water. `Fluid.getEmpty()` returns an empty stack.
