---
layout: wiki
title: "Set a component by ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const stack = Item.of('minecraft:diamond_hoe', {
    'minecraft:damage': 9
  })
  console.info('stack-set-component ' + (stack.toItemString()))
})
```

## What it does

Sets the hoe’s damage to nine points.

## Issues

> On the tested build, calling `stack.set('minecraft:damage', 9)` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
