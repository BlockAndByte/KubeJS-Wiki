---
layout: wiki
title: "Read the fast eating time"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
  console.info('food-read-fast ' + new Food().fastToEat().getEatSeconds())
})
```

## What it does

Calling `fastToEat()` sets the builder’s eating time to about 0.8 seconds. The log shows the full floating-point value.
