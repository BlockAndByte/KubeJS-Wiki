---
layout: wiki
title: "Check the minimum fluid quantity"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const parsed = Fluid.sizedIngredientOfString('500x minecraft:water')
  console.info('fluid-format-short ' + (parsed.getOrThrow().test(Fluid.water(499)) + ' / ' + parsed.getOrThrow().test(Fluid.water(500))))
})
```

## What it does

The 500 mB ingredient rejects 499 mB of water and accepts 500 mB.
