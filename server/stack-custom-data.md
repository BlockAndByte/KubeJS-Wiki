---
layout: wiki
title: "Store custom data"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const stack = Item.of('minecraft:diamond_hoe', {
    'minecraft:custom_data': { harvests: 3 }
  })
  console.info('stack-custom-data ' + (stack.toItemString()))
})
```

## What it does

Stores `harvests` in the hoe’s custom data. The stack string shows the value as `3.0d` (a double).

## Issues

> On the tested build, calling `stack.setCustomData({ harvests: 3 })` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
