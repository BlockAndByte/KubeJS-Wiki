---
layout: wiki
title: "Build a bounded long component"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const Numbers = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.NumberComponent')
  const range = Numbers.longRange(1, 64)
  console.info('recipe-part-long ' + (range.min() + ' / ' + range.max()))
})
```

## What it does

The minimum and maximum on this numeric component are 1 and 64. This example only inspects the bounds.
