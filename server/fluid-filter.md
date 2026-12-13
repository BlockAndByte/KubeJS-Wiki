---
layout: wiki
title: "Match fluid components"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const data = { 'minecraft:custom_name': 'Spring Water' }
  const water = Fluid.of('minecraft:water', 500, data)
  const a = Fluid.ingredientOf(['minecraft:water'], data)
  const b = Fluid.ingredientOf(['minecraft:water'], data, true)
  console.info('fluid-filter ' + (a.test(water) + ' ' + b.test(water) + ' ' + b.test(Fluid.water())))
})
```

## What it does

Both filters matched water carrying the custom name. The filter with the final `true` rejected plain water.
